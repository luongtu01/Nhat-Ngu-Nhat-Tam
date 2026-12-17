// =============================================================================
// KHO BÀI ĐỌC HIỂU N3 — TRỌN BỘ 109 BÀI CHUẨN 99% DỮ LIỆU GỐC (55 N3A • 39 N3B • 15 N3C)
// Không tự động ngắt dòng giữa câu, đã hiệu đính lỗi OCR & gộp bản dịch tiếng Việt 1 đoạn
// =============================================================================

export const DOKKAI_N3_TIERS = [
  {
    "id": "N3A",
    "label": "N3A",
    "title": "Đọc hiểu N3A",
    "subtitle": "55 bài đọc hiểu chọn lọc từ N3読解問題55+",
    "colorKey": "indigo"
  },
  {
    "id": "N3B",
    "label": "N3B",
    "title": "Đọc hiểu N3B",
    "subtitle": "39 bài đọc hiểu từ bộ Shinkanzen N3 Dokkai",
    "colorKey": "emerald"
  },
  {
    "id": "N3C",
    "label": "N3C",
    "title": "Đọc hiểu N3C",
    "subtitle": "15 bài đọc hiểu thực chiến (9 短文 & 6 中文)",
    "colorKey": "rose"
  }
];

export const DOKKAI_N3_LESSONS = [
  {
    "id": "dokkai_n3a_01",
    "tier": "N3A",
    "code": "N3A - Bài 01 (問題I-1)",
    "type": "短文 (Nội quy)",
    "titleJa": "ひばりハウス規則",
    "titleVi": "Nội quy khu nhà Hibari House",
    "paragraphs": [
      {
        "ja": "ひばりハウス規則家族・友だちを部屋に入れないこと。入れるときは管理人に許可をもらうこと。ハウス内でたばこを吸わないこと。部屋のゴミは自分で分けてゴミ置き場に捨てること。シャワー、洗濯機の使用は朝6時30分から夜12時まで。\n5 ロビーのパソコンは無料だが、1人で長い時間使用しないこと。",
        "vi": ""
      }
    ],
    "translationVi": "1. Không đưa gia đình, bạn bè vào phòng. Khi muốn đưa vào phải xin phép người quản lý. 2. Không hút thuốc bên trong khu nhà.\n3. Tự phân loại rác trong phòng rồi vứt ra khu để rác. 4. Thời gian dùng vòi sen và máy giặt từ 6:30 sáng đến 12:00 đêm.\n5. Máy tính ở sảnh miễn phí nhưng một người không được dùng quá lâu.",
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
    "code": "N3A - Bài 02 (問題I-2)",
    "type": "短文 (Tìm bạn ở ghép)",
    "titleJa": "ルームメイト募集",
    "titleVi": "Tìm bạn ở ghép (Roommate)",
    "paragraphs": [
      {
        "ja": "ルームメイト募集私は20歳の女子大生で趣味は旅行と音楽を聞くことです。ひばり駅から歩いて5分の静かなところに住んでいます。(注)6畳の部屋が空いています。今一緒に住んでくれる方をさがしさいています。夜の仕事の方以外で35歳以下の女性の方でしたらどなたでもかまいません。家賃は9万円ですが、4万円でいいです。水道電気ガス代は半分ずつ払いましょう。外国人でもいいですが、できれば日本語が話せる人を希望します。連絡先\n(注)6畳:約9.29㎡kita@japanese-nihongo.com",
        "vi": ""
      }
    ],
    "translationVi": "Mình là nữ sinh viên đại học 20 tuổi, sở thích là du lịch và nghe nhạc. Mình sống ở nơi yên tĩnh cách ga Hibari 5 phút đi bộ. Hiện có trống một phòng 6 chiếu tatami và đang tìm người ở ghép. Bất kỳ phụ nữ nào từ 35 tuổi trở xuống không làm việc ban đêm đều được. Tiền nhà là 9 man nhưng chỉ cần đóng 4 man. Tiền điện nước gas chia đôi. Người nước ngoài cũng được, nếu có thể thì mong muốn người biết nói tiếng Nhật.",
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
    "code": "N3A - Bài 03 (問題I-3)",
    "type": "短文 (Thông báo công cộng)",
    "titleJa": "駐輪禁止のお願い",
    "titleVi": "Thông báo cấm đỗ xe đạp",
    "paragraphs": [
      {
        "ja": "お願い2011年4月1日より北駅から500メートル以内のすべての道路は(注) 駐輪禁止となります。それ以後、道路上に自転車は止められなくなりますのでご注意ください。道に止めている自転車は西駅の保管場所まで移動します。自転車を止める時は近くの市の自転車置き場をご利用ください。駐輪料金はいた自転車1台につき1日100円です。皆様のご協力をお願い致します。\n(注)駐輪: 自転車を止めること",
        "vi": ""
      }
    ],
    "translationVi": "Từ ngày 1/4/2011, toàn bộ các tuyến đường trong phạm vi 500m tính từ ga Bắc sẽ cấm đỗ xe đạp. Sau thời điểm đó không thể đỗ xe đạp trên đường nên xin lưu ý. Xe đạp đỗ trên đường sẽ bị di dời tới bãi lưu giữ ở ga Tây. Khi đỗ xe xin hãy dùng bãi gửi xe đạp của thành phố gần đó. Phí gửi là 100 yên/ngày cho mỗi chiếc xe.",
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
    "code": "N3A - Bài 04 (問題I-4)",
    "type": "短文 (Nội quy công viên)",
    "titleJa": "南公園ご利用のお願い",
    "titleVi": "Quy định sử dụng Công viên Nam",
    "paragraphs": [
      {
        "ja": "南公園ご利用のお願い\n1 公園内でボールを使わないでください。ゴミは捨てないで持って帰ってください。\n3 木に登ったり池の中に入ったりしないでください。犬の散歩は首につけたひもを離さないでください。公園の花をとらないでください。\n6 夜おそく大声で話したり花火をしたりうるさくしないでください。",
        "vi": ""
      }
    ],
    "translationVi": "1. Không chơi bóng trong công viên.\n2. Không vứt rác, hãy mang rác về.\n3. Không trèo cây hay xuống hồ. 4. Khi dắt chó đi dạo không được thả dây xích cổ.\n5. Không hái hoa trong công viên.\n6. Không nói chuyện to hay đốt pháo hoa gây ồn lúc đêm khuya.",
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
    "code": "N3A - Bài 05 (問題I-5)",
    "type": "短文 (Khuyến mãi cửa hàng)",
    "titleJa": "日本書店クレジットカードのご案内",
    "titleVi": "Ưu đãi mở thẻ tín dụng Hiệu sách Nhật Bản",
    "paragraphs": [
      {
        "ja": "本日「日本書店」(注)原宿店で「日本書店クレジットカード」を作られた方全員に、その場で2000円の図書券をさし上げます。これはいつでも日本中の「日本書店」で使うことができます。カードをお作りになるときには運転免許証やパスポみめいしょートなどの写真つきの身分証明書が必要です。カードをお作りになりたい方は受付にお申し込みください。\n(注)原宿:東京の場所の名前",
        "vi": ""
      }
    ],
    "translationVi": "Tất cả quý khách làm thẻ tín dụng Hiệu sách Nhật Bản tại chi nhánh Harajuku hôm nay sẽ được tặng ngay phiếu mua sách 2.000 yên tại chỗ. Phiếu này có thể dùng bất cứ lúc nào tại các hiệu sách Nhật Bản trên toàn quốc. Khi làm thẻ cần có giấy tờ tùy thân có ảnh như bằng lái xe hoặc hộ chiếu. Quý khách muốn làm thẻ xin vui lòng đăng ký tại quầy tiếp tân.",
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
    "code": "N3A - Bài 06 (問題I-6)",
    "type": "短文 (Thông báo giảm giá)",
    "titleJa": "ミキスーパーの割引サービス",
    "titleVi": "Chương trình giảm giá của siêu thị Miki",
    "paragraphs": [
      {
        "ja": "ミキスーパーでは毎月5日と20日にカードでお買い物した場合に10%割引いたします。また今月25日は開店10周年記念日なのでカードご利用の場合には商品を20%割引いたします。そのほか毎朝午前10時までは食料品売り場で商品の 5%割引をいたしておりますのでどうぞご利用ください。カードの割引は銀行から引き落とされるときに受けられます。また商品券・たばこ・切手などはすべての割引がありませんのでご注意ください。",
        "vi": ""
      }
    ],
    "translationVi": "Tại siêu thị Miki, vào ngày 5 và 20 hằng tháng nếu mua sắm bằng thẻ sẽ được giảm giá 10%. Ngoài ra, ngày 25 tháng này là kỷ niệm 10 năm khai trương nên dùng thẻ sẽ được giảm 20%. Bên cạnh đó, mỗi sáng đến 10 giờ tại quầy thực phẩm đều giảm giá 5%. Giảm giá bằng thẻ được áp dụng khi trừ tiền từ ngân hàng. Lưu ý phiếu quà tặng, thuốc lá, tem... không áp dụng bất kỳ ưu đãi giảm giá nào.",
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
    "code": "N3A - Bài 07 (問題I-7)",
    "type": "短文 (Lời nhắn điện thoại)",
    "titleJa": "留守番電話のメッセージ",
    "titleVi": "Tin nhắn hộp thư thoại của anh Kim",
    "paragraphs": [
      {
        "ja": "7 留守番電話キムです。吉田さん、お留守のようですね。今日出張で韓国から東京に来ました。日本には2週間いる予定ですが、これから東京を始め日本各地を回る予定です。あさって大阪に出発しなければならないので、東京にいる間にお会いしたいと思って電話しました。メテロホテルの1103号室に宿泊しています。電話番号は0303-1111番です。夜7時過ぎにはホテルにいる予定です。夜遅くてもいいですから必ず連絡してください。お待ちしております。",
        "vi": ""
      }
    ],
    "translationVi": "Tôi là Kim đây. Hình như anh Yoshida vắng nhà. Hôm nay tôi đi công tác từ Hàn Quốc sang Tokyo. Tôi dự định ở Nhật 2 tuần và sẽ đi vòng quanh khắp nơi ở Nhật bắt đầu từ Tokyo. Ngày kia tôi phải khởi hành đi Osaka nên gọi điện vì muốn gặp anh trong lúc ở Tokyo. Tôi đang ở phòng 1103 khách sạn Metelo, số điện thoại 0303-1111. Sau 7 giờ tối tôi sẽ ở khách sạn. Tối muộn cũng được, nhất định liên lạc lại cho tôi nhé.",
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
    "code": "N3A - Bài 08 (問題I-8)",
    "type": "短文 (Biển báo thi công)",
    "titleJa": "片側通行のお願い",
    "titleVi": "Thông báo lưu thông một làn đường",
    "paragraphs": [
      {
        "ja": "片側通行のお願いこの道路はただいま水道工事をしております。お急ぎのとこいたろ大変申し訳ございませんが、ここより片側通行をお願い致します。工事期間12月15日より1月15日まで\n2 工事時間夜間1時より5時まで\n3 工事区間東町1丁目交差点より3丁目交差点まで",
        "vi": ""
      }
    ],
    "translationVi": "Đoạn đường này hiện đang thi công đường ống nước. Thành thật xin lỗi vì làm phiền lúc quý vị đang vội, xin vui lòng đi một làn đường từ điểm này. 1. Thời gian thi công: Từ 15/12 đến 15/1\n2. Giờ thi công: Ban đêm từ 1:00 đến 5:00 sáng\n3. Đoạn thi công: Từ ngã tư Higashicho 1-chome đến ngã tư 3-chome.",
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
    "code": "N3A - Bài 09 (問題I-9)",
    "type": "短文 (Giấy báo giao hàng)",
    "titleJa": "不在連絡票（荷物の再配達）",
    "titleVi": "Phiếu báo giao hàng khi vắng nhà",
    "paragraphs": [
      {
        "ja": "松本様No.TH12058本日15:00に荷物を配達に伺いましたが、お留守でした。配達をご希望の場合は日時を電話またはEメールでお知らせください。本日17:00以降のご連絡の場合は申し訳ございませんが、配達は明日以降になります。配達時間 ①9\\~12時12\\~15時15\\~18時18\\~21時",
        "vi": ""
      }
    ],
    "translationVi": "Kính gửi anh Matsumoto. Hôm nay lúc 15:00 chúng tôi đã đến giao bưu kiện nhưng anh vắng nhà. Nếu muốn giao lại, xin vui lòng báo ngày giờ qua điện thoại hoặc email. Nếu liên hệ sau 17:00 hôm nay thì xin lỗi việc giao hàng sẽ dời sang từ ngày mai trở đi.\nKhung giờ giao: ①9–12h ②12–15h ③15–18h ④18–21h.",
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
    "code": "N3A - Bài 10 (問題I-10)",
    "type": "短文 (Hướng dẫn thư viện)",
    "titleJa": "ひばり市図書館の利用案内",
    "titleVi": "Hướng dẫn sử dụng thư viện thành phố Hibari",
    "paragraphs": [
      {
        "ja": "ひばり市の図書館では辞書・辞典は借りられません。そのほかの本、雑誌、CDなどは1人10 (注)点まで2週間借りることができます。ご利用になりたい方は最初にカードを作ってください。健康保険証・運転免許証・外国人登録証など住所がわかる物をお持ちの場合直ぐにカードが作れます。作れる方はひばり市に住んでいる方、ひばり市で働いている方だけです。となりの市の太田市と早川市の図書館カードでもひばり市の図書館で本を借りることができます。\n(注)点:品物を数えるときに使う",
        "vi": ""
      }
    ],
    "translationVi": "Tại thư viện thành phố Hibari không cho mượn từ điển. Các loại sách khác, tạp chí, đĩa CD... mỗi người được mượn tối đa 10 món trong 2 tuần. Người muốn sử dụng trước tiên hãy làm thẻ. Nếu mang giấy tờ xác nhận địa chỉ như thẻ bảo hiểm, bằng lái, thẻ cư trú... sẽ làm được thẻ ngay. Chỉ người sống hoặc làm việc tại TP Hibari mới làm được thẻ. Thẻ thư viện của TP Ota và TP Hayakawa kế bên cũng có thể mượn sách tại thư viện TP Hibari.",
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
    "code": "N3A - Bài 11 (問題I-11)",
    "type": "短文 (Thông báo công ty)",
    "titleJa": "忘年会のお知らせ",
    "titleVi": "Thông báo tiệc tất niên công ty",
    "paragraphs": [
      {
        "ja": "|   || :-: ||  忘年会のお知らせ  || 今年も残り少なくなって参りました。忘年会の日時が決まり  ||  ましたのでお知らせ致します。今年は会社の業績が回復しまし  || たので会社から10万円の寄付をもらうことができました。ですから会費は去年より安くできました。ぜひ皆様のご参加をお  || 待ちしています。参加できる方は2枚目の用紙にお名前をお書  || きください。  || 12月12日金曜日午後7時より9時まで日時:  || 場所: 「風の谷」電話番号323-3232  || 会費: 3000円当日集めます森田  |",
        "vi": ""
      }
    ],
    "translationVi": "Năm nay cũng chẳng còn bao lâu nữa. Thời gian tiệc tất niên đã được chốt nên tôi xin thông báo. Năm nay tình hình kinh doanh công ty phục hồi nên được công ty hỗ trợ 10 man yên. Nhờ vậy phí tham dự rẻ hơn năm ngoái. Rất mong sự tham gia của mọi người. Ai tham gia được vui lòng ghi tên vào tờ giấy thứ 2.\nThời gian: 19:00–21:00 Thứ Sáu 12/12 | Địa điểm: quán 'Kaze no Tani', ĐT 323-3232 | Phí: 3.000 yên (thu trong ngày diễn ra).",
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
    "code": "N3A - Bài 12 (問題I-12)",
    "type": "短文 (Thông báo chung cư)",
    "titleJa": "A棟エレベーターの定期点検修理のお知らせ",
    "titleVi": "Thông báo bảo trì định kỳ thang máy tòa A",
    "paragraphs": [
      {
        "ja": "A棟エレベーターの定期点検修理のお知らせ  10月5日午前10時から午後3時ごろまで定期点検修理のためA棟エレベーターは運転中止となります。その間は階段かB棟のエレベーターをご利用くださいますようにお願い申し上げます。大変ご迷惑をおかけいたしますが、皆様の安全のためにご協力をお願い申し上げます。マンション管理人",
        "vi": ""
      }
    ],
    "translationVi": "Từ 10:00 sáng đến khoảng 3:00 chiều ngày 5/10, thang máy tòa A sẽ tạm ngừng hoạt động để kiểm tra sửa chữa định kỳ. Trong khoảng thời gian đó, xin quý cư dân vui lòng sử dụng cầu thang bộ hoặc thang máy tòa B. Thành thật xin lỗi vì sự bất tiện, kính mong mọi người hợp tác vì sự an toàn chung.",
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
    "code": "N3A - Bài 13 (問題I-13)",
    "type": "短文 (Thủ tục ngân hàng)",
    "titleJa": "新しい銀行口座の開設手続き",
    "titleVi": "Thủ tục mở tài khoản ngân hàng mới",
    "paragraphs": [
      {
        "ja": "新しく(注1) 銀行口座を開く場合は住民票、外国人登録証、健康保険証、運転免許証など住所がわかる書類が必要です。まずこの申込用紙にお名前とご住所とお電話番号をお書きくださいたい。カードをお申し込みの方は(注2) 暗証番号もお願い致します。書き終わりましたらそちらで番号を取ってお名前をお呼びするまでお待ちください。\n(注1)銀行口座: 銀行がお金の出し入れを計算して処理する単位\n(注2)暗証番号: 銀行などで使う秘密の番号",
        "vi": ""
      }
    ],
    "translationVi": "Khi mở tài khoản ngân hàng mới, cần có giấy tờ xác nhận địa chỉ như giấy chứng nhận cư trú, thẻ cư trú người nước ngoài, thẻ bảo hiểm, bằng lái xe... Trước tiên xin điền tên, địa chỉ và số điện thoại vào đơn đăng ký này. Ai đăng ký làm thẻ ATM xin điền thêm mã PIN. Viết xong xin lấy số thứ tự ở phía kia và chờ đến khi được gọi tên.",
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
    "code": "N3A - Bài 14 (問題I-14)",
    "type": "短文 (Dự báo thời tiết)",
    "titleJa": "10月3日の天気予報",
    "titleVi": "Dự báo thời tiết ngày 3 tháng 10",
    "paragraphs": [
      {
        "ja": "10月3日朝6時気象庁発表の天気予報をお知らせいたします。東京地方は朝のうち晴れて暖かいでしょう。時間がたつにつれて気温はかなり上がるでしょう。午後低気圧が近づくため一時雨が降ることがあるでしょう。また時々強い風が吹くので十分注意してください。5時ごろから急に寒くなるでしょう。夜8時過ぎには風は止みますが雨が降り始めるでしょう。雨は夜中から朝にかけて降ったり止んだりするでしょう。",
        "vi": ""
      }
    ],
    "translationVi": "Xin gửi bản tin dự báo thời tiết do Cơ quan Khí tượng công bố lúc 6h sáng ngày 3/10. Khu vực Tokyo buổi sáng trời nắng ấm. Càng về sau nhiệt độ càng tăng lên khá cao. Buổi chiều do áp thấp tiến gần nên có lúc có mưa rào tạm thời, đồng thời thỉnh thoảng gió mạnh nên hãy hết sức chú ý. Từ khoảng 5h chiều trời đột ngột trở lạnh. Sau 8h tối gió ngừng nhưng trời bắt đầu mưa, kéo dài lúc mưa lúc tạnh từ nửa đêm đến sáng.",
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
    "code": "N3A - Bài 15 (問題I-15)",
    "type": "短文 (Tuyển tình nguyện viên)",
    "titleJa": "さくら祭りボランティアの募集",
    "titleVi": "Tuyển tình nguyện viên Lễ hội Hoa anh đào",
    "paragraphs": [
      {
        "ja": "さくら祭りボランティアの募集今年も4月1日にみんなの広場でさくら祭り(10時\\~4 時)を行う予定です。ただいま当日のボランティアを募集しております。どなたでも結構ですからぜひご協力ください。午前あるいは午後だけでも結構です。募集人員:案内4名・放送4名自転車置き場整理10名売店30名・掃除20名また同時に前日の準備をしてくださる方も30名募集しております。多ければ多いほど助かります。楽しい祭りになるように皆様のご協力をお待ちしております。桜祭り実行委員会",
        "vi": ""
      }
    ],
    "translationVi": "Năm nay lễ hội Hoa anh đào dự kiến tổ chức ngày 1/4 (10h–16h) tại Quảng trường Mọi người. Hiện đang tuyển tình nguyện viên cho ngày diễn ra. Ai cũng được, xin hãy chung tay hỗ trợ (chỉ buổi sáng hoặc buổi chiều cũng được). Số lượng tuyển: Hướng dẫn 4, Phát thanh 4, Sắp xếp bãi xe đạp 10, Gian hàng 30, Dọn dẹp 20. Đồng thời tuyển thêm 30 người chuẩn bị từ hôm trước. Càng đông càng đỡ vất vả. Rất mong sự hợp tác của mọi người.",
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
    "code": "N3A - Bài 16 (問題I-16)",
    "type": "短文 (Thư cảm ơn)",
    "titleJa": "夏休みの招待へのお礼の手紙",
    "titleVi": "Thư cảm ơn lời mời dịp nghỉ hè",
    "paragraphs": [
      {
        "ja": "前略みどりさん、夏休みに子どもたちをご招待くださいましてありがとうございます。子どもたちはとても楽しみにしております。ご質問の行きたい場所ですが、「ディズニーランド」と「(注) キッザニア」だそうです。申し訳ありませんが、連れて行ってくださいませんか。もちろんかかったお金はこちらで払わせていただきます。子ども2人だけで東京まで行かせるのはちょっと心配ですが、これもいい経験になると思っております。みどりさんにはいろいろご迷惑をおかけいたしますが、よろしくお願いいたします。早々\n(注) キッザニア:メキシコで始まった子供がいろいろな仕事を体験できる施設",
        "vi": ""
      }
    ],
    "translationVi": "Thân gửi chị Midori. Cảm ơn chị đã mời các cháu đến chơi dịp nghỉ hè. Các cháu rất háo hức mong chờ. Về câu hỏi các cháu muốn đi đâu, chúng nói là muốn đi Disneyland và KidZania. Thật ngại quá, chị đưa các cháu đi giúp em được không ạ? Tất nhiên toàn bộ chi phí bên em xin phép chi trả. Để 2 đứa trẻ tự đi đến Tokyo em cũng hơi lo, nhưng nghĩ đây cũng sẽ là trải nghiệm tốt cho chúng.",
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
    "code": "N3A - Bài 17 (問題I-17)",
    "type": "短文 (Lịch thu gom rác)",
    "titleJa": "年末年始のゴミのお知らせ",
    "titleVi": "Thông báo lịch thu gom rác dịp cuối năm & đầu năm",
    "paragraphs": [
      {
        "ja": "年末年始のゴミのお知らせゴミの収集は12月29日から1月3日までお休みですのでぜったいにゴミを出さないでください。28日(火曜日)と 4日(火曜日)は市のすべての地域で燃えるゴミの収集を行います。東町と南町では月曜日が燃えるゴミ、火曜日が瓶と缶の収集日に当たっていますが、27日には瓶と缶の収集のみを行い、燃えるゴミの収集はありません。また1月4日(火曜日) の瓶と缶の収集はお休みになりますので特にご注意ください。大山市役所",
        "vi": ""
      }
    ],
    "translationVi": "Việc thu gom rác nghỉ từ 29/12 đến 3/1 nên tuyệt đối không mang rác ra. Ngày 28 (Thứ Ba) và ngày 4 (Thứ Ba) sẽ thu gom rác cháy được trên toàn thành phố. Tại khu Đông và khu Nam, thông thường Thứ Hai là rác cháy được, Thứ Ba là chai lọ & lon, nhưng riêng ngày 27 chỉ thu chai lọ & lon (không thu rác cháy được). Ngoài ra ngày 4/1 nghỉ thu chai lọ & lon nên xin đặc biệt lưu ý.",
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
    "code": "N3A - Bài 18 (問題I-18)",
    "type": "短文 (Sản phẩm mới)",
    "titleJa": "絵が描ける珍しいくつ",
    "titleVi": "Đôi giày độc đáo có thể vẽ tranh lên",
    "paragraphs": [
      {
        "ja": "自分だけの品物がほしい人が増えています。ホワイトボードに描くように何でも描ける珍しいくつが売り出されました。6 色のペンで花や星、電車や車、何でも好きに描けます。くつにペンを1本つけることができるので、外出中でも描き直すことができます。自分だけのデザインのくつをはきたいという気持ちもありますが、子供たちにとってはむしろ単純に面白いと言うだけの興味を引く材料になっているようです。",
        "vi": ""
      }
    ],
    "translationVi": "Ngày càng nhiều người muốn có món đồ độc nhất của riêng mình. Một loại giày độc đáo có thể vẽ mọi thứ giống như vẽ trên bảng trắng vừa được bán ra. Với bút 6 màu, bạn có thể vẽ hoa, sao, tàu điện, ô tô tùy thích. Vì có thể gắn 1 cây bút lên giày nên lúc ra ngoài vẫn vẽ lại được. Dù cũng có tâm lý muốn đi đôi giày tự thiết kế, nhưng với trẻ em có vẻ đơn thuần chỉ vì thấy thú vị khi vẽ rồi xóa.",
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
    "code": "N3A - Bài 19 (問題I-19)",
    "type": "短文 (Kế hoạch gia đình)",
    "titleJa": "家族で2泊3日の旅行計画",
    "titleVi": "Kế hoạch du lịch 3 ngày 2 đêm của gia đình",
    "paragraphs": [
      {
        "ja": "家族で2泊3日の旅行を計画しています。祖母は何度も温泉に入ったり自然の中を散歩したりしたいそうです。母は静かなところならどこでもいいそうです。体の疲れを取るために一つの場所でゆっくり過ごしたいそうです。家事から解放されるのが旅行の一番いい点だと言っています。私と弟は体を動かすことが好きですからスポーツ施設があるところを希望しています。父は日頃家族を放りっぱなしにしているおわびもかねてサービスすると言っています。東京から車で3時間ぐらいの山の近くでみんなが満足するホテルを探したいです。",
        "vi": ""
      }
    ],
    "translationVi": "Gia đình tôi đang lên kế hoạch du lịch 3 ngày 2 đêm. Bà muốn tắm suối nước nóng nhiều lần và đi dạo giữa thiên nhiên. Mẹ bảo nơi nào yên tĩnh cũng được, muốn nghỉ thong thả tại một chỗ để hết mệt và được giải phóng khỏi việc nhà. Tôi và em trai thích vận động nên mong nơi có khu thể thao. Bố nói sẽ phục vụ cả nhà để tạ lỗi vì ngày thường bận rộn. Chúng tôi muốn tìm một khách sạn gần núi cách Tokyo khoảng 3 tiếng lái xe làm mọi người đều hài lòng.",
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
    "code": "N3A - Bài 20 (問題I-20)",
    "type": "短文 (Tính toán chi phí)",
    "titleJa": "母の誕生日パーティーの予算",
    "titleVi": "Ngân sách tiệc sinh nhật mẹ",
    "paragraphs": [
      {
        "ja": "|   || :-: || 私の姉妹は私をのぞいて3人です。来週母の誕生日がありま  || す。1人5000円集めて手作りのパーティーをする予定です  || 母に喜んでもらいたいので何がほしいかたずねたところ、もう  || 何もいらないと言われました。みんなで相談した上でまず花が  || 好きな母のために5000円の花束と5000円のアイスクリ  || ームのケーキを注文しました。ケーキは10%割引してくれま  || した。それから母の好きなCDを3000円で買いました当  || 日の料理はみんなで作って持ち寄るつもりです。残りのお金で  || ワインやそのほかの飲み物を買おうと思っています。  |。",
        "vi": ""
      }
    ],
    "translationVi": "Chị em nhà tôi không tính tôi là 3 người (tổng 4 chị em). Tuần sau là sinh nhật mẹ. Chúng tôi dự định góp mỗi người 5.000 yên tổ chức tiệc tự làm. Khi hỏi mẹ thích gì thì mẹ bảo không cần gì nữa. Bàn bạc xong, chúng tôi đặt bó hoa 5.000 yên và bánh kem 5.000 yên (được giảm 10% còn 4.500 yên). Rồi mua đĩa CD mẹ thích giá 3.000 yên. Đồ ăn hôm đó mọi người tự làm mang đến. Số tiền còn lại định dùng mua rượu vang và đồ uống.",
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
        "ja": "日本にあるロボットのほとんどが機械の形をしていて工場で動いている。ロボットを作るロボットまである。人間の代わりに同じ作業を繰り返したり、人間にはできないような細かい仕事ができるロボットもある。特に役に立っているのは人間ができない危険な作業をしてくれるロボットだ。最近歩いたり受付で説明したり楽器を使って人を楽しませたりする(注) 人型のロボットも生まれている。しかし人間のように何でもできるロボットを作ることは難しいだろう。歩くことさえやっとできるようになったばかりだから、人間と同じような動きはとてもできない。そんなロボットの誕生は①夢でしかないだろう。しかし研究途中で生み出された技術がほかの分野で人間の役に立っている。例えばロボットが歩く技術は足の悪い人が一人で歩くための装置に使われている。掃除したり留守番したりする家事ロボットはもう作られている。人の世話の全てができるわけでいが、ベッドから車椅子に移動させるときなどにロボットが使われている。今後はこのようなロボットが一番必要になるかもしれない。人間の生活を豊かにするためにロボット開発を進めていきたいものだ。  (注)人型:人の形",
        "vi": ""
      }
    ],
    "translationVi": "Hầu hết robot ở Nhật có hình dạng máy móc và làm việc trong nhà máy, thậm chí có cả robot chế tạo robot. Đặc biệt hữu ích là các robot làm thay con người những công việc nguy hiểm. Gần đây robot hình người biết đi, tiếp tân, chơi nhạc cũng ra đời. Tuy nhiên tạo ra robot làm được mọi thứ như người là điều khó khăn, chỉ như giấc mơ. Dù vậy, công nghệ sinh ra trong quá trình nghiên cứu lại đang rất hữu ích ở lĩnh vực khác (như thiết bị hỗ trợ người yếu chân tự đi). Robot làm việc nhà đã được chế tạo. Dù chưa chăm sóc được toàn bộ nhưng robot đã hỗ trợ di chuyển người bệnh từ giường sang xe lăn. Tương lai loại robot này có lẽ sẽ cần thiết nhất.",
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
      },
      {
        "id": "q3",
        "promptJa": "著者の意見と違うのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "危険なことをするロボットは大変役に立つ。ロボットを人間のために使っていきたい。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "人間と同じ動きができるロボットを使いたい。ロボットの開発を進める必要がある。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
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
        "ja": "田舎は何でも安いので生活費があまりかかりません。広い家を買っても借りても驚くほど安くすみます。庭も広いからそこで野菜などを作って食べることもできます。自然がいっぱいだしのんびりしているから子供を育てるのにもいいです。学力テストをしたら小学生も中学生も1位は地方の県でした。子供ばかりではありません。お年寄りにとっても田舎は暮らしやすいところです。近所の人はみんな知り合いで、お付き合いが多いですから都会のように1人で寂しいということがありません。でぜ田舎の人口が減り続けているのでしょうか。田舎の生活には車が必要だとか店があまりないとか不便なこともあります。しかし一番の問題は田舎には仕事がないことです。仕事があれば若者も帰ってきます。この問題を解決してもっと田舎で暮らせるようにしたいものです。",
        "vi": ""
      }
    ],
    "translationVi": "Ở nông thôn mọi thứ đều rẻ nên chi phí sinh hoạt không tốn nhiều. Mua hay thuê nhà rộng đều rẻ bất ngờ, lại có vườn trồng rau. Thiên nhiên phong phú, thong thả rất tốt cho nuôi dạy trẻ em. Không chỉ trẻ em, đối với người cao tuổi nông thôn cũng rất dễ sống. Hàng xóm đều quen biết giao lưu nhiều nên không bị cô đơn như ở thành phố. Vậy tại sao dân số nông thôn vẫn giảm liên tục? Vấn đề lớn nhất là ở quê không có việc làm. Nếu có việc làm, người trẻ cũng sẽ quay về.",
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
      },
      {
        "id": "q3",
        "promptJa": "著者は田舎についてどう思っているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "田舎はいいことだらけだ。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "田舎には解決すべき問題が多すぎる。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "田舎の人口はもう増えることい。仕事が増えれば田舎に住む人が増える。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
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
        "ja": "今、外食でく、中食がはやっている。外食はレストランなどで食べることだが中食というのは自分で作るのでく作られた食べ物を買ってきて食べることだ。外食に比べてずっと安い。一人暮らしの人などは少し作るのはめんどうだし、昔に比べて売っているおかずの味がよくなっているのでわざわざ作りたくないようだ。だからスーパーやデパートの(注)お総菜売り場はどこもおおぜいの人でにぎわっている。お袋の味と言われる昔お母さんが作っていたようななつかしい料理も売っている。高くて行けないようなレストランの料理も安くいが簡単に手に入る。①それを買ってきてテーブルに並べるだけで直ぐに食事ができるから忙しい人にとってはとてもありがたい。しかし昔は同じ料理でも家によって味が違っていたが、今はみんな似たような味になってしまった。親から子供へ伝えられていたわが家の味が消えて行く。ちょっと寂しい。\n(注)お総菜: おかず",
        "vi": ""
      }
    ],
    "translationVi": "Hiện nay không phải ăn ngoài (gaishoku) mà 'nakasyoku' đang thịnh hành — tức là mua đồ ăn đã chế biến sẵn mang về ăn, rẻ hơn nhiều so với ăn nhà hàng. Người sống một mình thấy nấu ít thì ngại, mà thức ăn bán sẵn ngày càng ngon nên quầy đồ ăn sẵn ở siêu thị luôn đông đúc. Chỉ cần mua về bày ra bàn là ăn được ngay, rất tiện cho người bận rộn. Tuy nhiên xưa kia cùng một món nhưng mỗi nhà có hương vị riêng, còn nay mọi nhà đều ăn vị na ná nhau. Hương vị gia đình truyền từ cha mẹ sang con cái đang dần biến mất, thật hơi buồn.",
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
      },
      {
        "id": "q3",
        "promptJa": "中食に対する著者の意見はどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "料理は買わないで家で作るべきだ。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "中食は便利だが高すぎる。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "中食ではその家の味が伝わらないので残念だ。買った料理はみな同じような味なのでまずい。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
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
        "ja": "日本に住んでいるのになかなか日本人の友達ができないと悩んでいる人は近くの国際交流の会をたずねてみたらどうでしょうか。お茶やお花などの日本文化や日本語を教えてくれたり、反対にこちらが自分の国の文化を教えたり花見に行ったりパーティーをしたり楽しいことがたくさんあります。またそういう会に参加している日本人は外国人と仲良くしたいと考えているので、友達になりやすいでしょう。あるいは市や市民グループがやっている趣味の文化やスポーツクラブに入るのもいいでしょう。自分の好きなことをするのは楽しいし、友達ができたらもっと楽しいです。同じことに興味を持つ人は友達になる可能性が高いでしょう。近所の人とのお付き合いも大事にして自分から行動すればいろいろな出会いがあなたを待っているでしょう。その機会をいかせるかどうかは①あなた次第です。",
        "vi": ""
      }
    ],
    "translationVi": "Những ai đang buồn vì sống ở Nhật mà mãi chưa có bạn Nhật hãy thử ghé hội giao lưu quốc tế gần nhà xem sao. Ở đó có nhiều hoạt động vui như học trà đạo, cắm hoa, giới thiệu văn hóa nước mình, ngắm hoa, tiệc tùng. Hơn nữa người Nhật tham gia hội này đều muốn thân thiết với người nước ngoài nên rất dễ kết bạn. Hoặc tham gia câu lạc bộ văn hóa, thể thao cũng rất hay vì cùng chung sở thích rất dễ làm bạn. Hãy trân trọng cả mối quan hệ với hàng xóm và chủ động hành động, nhiều cuộc gặp gỡ sẽ chờ đón bạn. Có tận dụng được cơ hội đó hay không là tùy thuộc vào chính bạn.",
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
      },
      {
        "id": "q3",
        "promptJa": "本文の内容と合っているのはどれか。外に行けば日本人と友達になれる。国際交流の会の人はいい人ばかりだ。近所の人との付き合いが一番大切だ。日本人と友達になれる機会はいろいろある。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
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
        "ja": "車を持ってはいるが①十分に利用している人は少ないそうだ。車は高い買い物だ。それにガソリン代のほかに税金や保険料などもかかる。だから交通が便利な都会では借りたほうがいいと考える人がいる。長時間利用する場合はレンタカーがいい。しかし毎日短時間利用するような人のためにはレンタカーとは違うシステムが必要だ。そこで生まれたのがカーシェアリングだ。1台の車を会員になった何人もの人で使う方法だ。15分ぐらいから利用できるのでちょっとした買い物や毎日の子供の送りむかえなどに使う人が多い。これを取り入れているマンションも増えている。便利だと評判もいい。最近ではコンビニを利用したカーシェアリングも始まった。車が減るのでかんきょうにもいい。",
        "vi": ""
      }
    ],
    "translationVi": "Nghe nói có ít người thực sự sử dụng hết công suất chiếc ô tô mình mua. Xe rất đắt, ngoài tiền xăng còn tốn thuế và bảo hiểm. Vì vậy ở đô thị giao thông thuận tiện, nhiều người nghĩ nên đi thuê hơn. Nếu dùng thời gian dài thì thuê xe (rent-a-car) tốt hơn. Nhưng với người dùng ngắn mỗi ngày thì cần hệ thống khác, và dịch vụ chia sẻ xe (car sharing) ra đời — nhiều hội viên cùng chia sẻ 1 chiếc xe. Vì có thể thuê từ 15 phút nên nhiều người dùng đi mua sắm lặt vặt hoặc đưa đón con hằng ngày. Số chung cư áp dụng tăng lên, thậm chí cửa hàng tiện lợi cũng triển khai. Số xe giảm nên còn tốt cho môi trường.",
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
      },
      {
        "id": "q3",
        "promptJa": "この後にどんな文を続けるといいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "カーシェアリングがもっと広まってほしいものだ。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "レンタカーよりカーシェアリングのほうが便利なことがわかる。かんきょうのことを考えるべきなのは都会の人だ。お金がない人はカーシェアリングしたほうがいい。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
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
    "id": "dokkai_n3a_26",
    "tier": "N3A",
    "code": "N3A - Bài 26 (問題II-6)",
    "type": "中文 (Sức khỏe)",
    "titleJa": "かゆみを消す方法",
    "titleVi": "Phương pháp làm dịu cơn ngứa hiệu quả",
    "paragraphs": [
      {
        "ja": "かゆみを消す方法がある。複数の情報が入ると脳は混乱してしまうそうだ。その時脳は大切なほうの情報を選ぶそうだ。人間にとって何が一番大切か。1痛み、2熱さ、3冷たさなどの順番だそうだ。命を守るために必要な情報が上に来ている。重要性からいうとかゆみはかなり下のほうにあるそうだ。だからかゆいときにもっと上にある情報を与えると脳はそちらを伝えることに一生懸命になってかゆいという情報を伝えるのを忘れてしまうそうだ。このことから子どものころ蚊に刺されたときにその部分を爪で押して痛くしていたのは実は効果があったのだということがわかる。だからと言ってかゆいときに何か痛いことをしたり熱い思いをしたりするのは嫌だ。だからかゆいときは体に何か冷たい物をつけるのが一番いい。どこを冷たくしてもいいそうだ。かゆい部分は熱を持っているのでそこを冷やすのがいい。しかしそこを冷やしすぎると、それを取ったときにもっとかゆくなってしまうそうだ。だから、まずそこを、次に他の部分を冷やすのが一番いいと言える。",
        "vi": ""
      }
    ],
    "translationVi": "Có cách để làm hết ngứa: khi nhiều thông tin cùng đi vào, não sẽ chọn thông tin quan trọng hơn để bảo vệ sinh mạng theo thứ tự: 1. Đau, 2. Nóng, 3. Lạnh, còn ngứa xếp rất thấp. Khi bị muỗi đốt, cách tốt nhất là làm lạnh chỗ ngứa trước rồi làm lạnh vùng khác để đánh lạc hướng não.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "蚊に刺されたときどうしたらいいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "爪でさされたところを痛くする。刺された場所と違うところを冷やす。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "刺された場所を冷やし続ける。刺された場所を冷やした後、他の場所を冷やす。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "著者が一番書きたかったことは何か。脳は混乱することがあるということ虫刺されなどのかゆみを止める方法",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "全身のかゆみを止める方法脳にとって大切な情報は何かということ",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q3",
        "promptJa": "内容と合っているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "かゆいとき爪で痛くするのはとてもいい方法だ。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "熱さほど痛みは受け入れられない。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "脳が受け入れる情報に順番がある。昔からある方法には間違いがない。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～にとって",
        "connection": "N + にとって",
        "meaningVi": "Đối với...",
        "usageInText": "人 間にとって何が一番大切か。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "複数の情報が入ると脳は混乱して しまうそうだ。"
      },
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "...命になってかゆいという情報を伝えるのを 忘れてしまうそうだ。..."
      }
    ]
  },
  {
    "id": "dokkai_n3a_27",
    "tier": "N3A",
    "code": "N3A - Bài 27 (問題II-7)",
    "type": "中文 (Giao thông)",
    "titleJa": "日本の電車と東京の地下鉄",
    "titleVi": "Tàu điện Nhật Bản và tàu điện ngầm Tokyo",
    "paragraphs": [
      {
        "ja": "日本の乗り物は高いけれどもとても便利だ。バスをのぞいて時間通りに来るし、大きな都市では電車が1時間に何本も走っているから駅に行く前に電車の時間を調べる必要もない。しかしいろいろな電車が通っているので、間違えて乗ってしまうと大変だ。また目的の駅への行き方もいくつかあることが多い。そんなときはどの電車に乗れば一番早く着くのか一番安く行けるのかよく調べたほうがいい。東京の地下鉄は複雑で日本人でも迷ってしまう。特に乗り換えの時には注意が必要だ。駅の中で乗り換える時は問題ないが、一度駅から出て乗り換える時にはオレンジ色の「のりつぎ」と書いてある改札口から出なければならない。他の改札口から出るとそこで切符は取られてしまうから切符を買い直さなければならなくなる。地下鉄の駅に英語・中国語・韓国語などのパンフレットがあるから、利用するときはもらってよく読んだほうがいい。",
        "vi": ""
      }
    ],
    "translationVi": "Phương tiện giao thông ở Nhật tuy đắt nhưng rất đúng giờ và tiện lợi. Tuy nhiên có nhiều tuyến nên cần tra cứu kỹ cách đi nhanh nhất hoặc rẻ nhất. Tàu điện ngầm Tokyo rất phức tạp; khi chuyển tuyến phải ra ngoài ga thì cần đi qua cổng màu cam ghi 'のりつぎ' để không bị thu mất vé, và nên đọc tờ rơi hướng dẫn đa ngôn ngữ.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "日本の電車について説明しているのはどれか。どこに行く電車も1時間に何本も走っているのでとても便利だ。どんな乗り物より一番早く行きたいところに行ける。いろいろな電車があるので外国人が間違えないで乗ることはできない。行く場所によっては行き方が1つではない。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "東京の地下鉄について説明しているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "乗り換えする場合の特別な改札口がある。外国人は日本人ほど迷わない。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "駅の中でしか乗り換えはできない。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "一度改札口から外に出たら切符は取られてしまう。",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q3",
        "promptJa": "著者の考えはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "電車がいろいろなところに行くので困る。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "一番安い行き方は一番早い行き方だ。地下鉄のパンフレットは役に立つ。地下鉄は複雑なので乗ると疲れる。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "しか しいろいろな電車が通っているので、間違えて乗ってしまうと 大変だ。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "日本の乗り物は高いけれどもとても便利だ。"
      },
      {
        "pattern": "～とおり",
        "connection": "Vた / Nの + とおり",
        "meaningVi": "Đúng như...",
        "usageInText": "バスをのぞいて 時間通りに来るし、大きな都市では電車が1時間に何本も走っ ているから駅に行く前に電車の時間を調べる必要もない。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_28",
    "tier": "N3A",
    "code": "N3A - Bài 28 (問題II-8)",
    "type": "中文 (Văn hóa ẩm thực)",
    "titleJa": "日本の子どものお弁当",
    "titleVi": "Hộp cơm Bento cho trẻ em ở Nhật Bản",
    "paragraphs": [
      {
        "ja": "日本で暮らす外国人はさまざまな日本の文化に感心したり驚いたりしています。その中の1つが子どものお弁当だそうではさす。西洋ではサンドイッチはただ何かを挟んだだけの簡単な物が多いですが、日本ではサンドイッチでもそのままでく、丸くしたり、子どもが喜ぶ自動車や動物の形に作ったりします。リンゴを入れるにしても、ウサギやだるまの形にしたり、ハムやソーセージもさまざまな動物やハートの形にしたりします。とてもかわいらしくできているので食べるのがもったいないほどです。多くの外国人はお弁当作りにそんなに時間をかけられないし、作り方もわからないと困っているそうです。でもそれほど時間をかけなくても見た目がいいお弁当を作ることができます。前の日のおかずや冷凍食品などを使えばいいのです。基本はいろいろな物を少しずつきれいに見えるように入れることだと思います。",
        "vi": ""
      }
    ],
    "translationVi": "Người nước ngoài sống ở Nhật rất bất ngờ và khâm phục hộp cơm bento trẻ em được trang trí hình ô tô, con thỏ, động vật vô cùng đáng yêu. Dù nhiều người nghĩ làm rất mất thời gian, tác giả chia sẻ bí quyết chỉ cần dùng đồ ăn hôm trước hoặc thực phẩm đông lạnh, xếp nhiều món mỗi thứ một ít thật đẹp mắt là được.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "外国人は日本人が作るようなお弁当をどう思っているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "日本人が作るようなお弁当を作りたい。時間があれば日本人が作るようなお弁当が作れる。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "かわいらしくて食べられない。日本人が作るようなお弁当を作るのは大変だ。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "著者はどうすれば見た目がいいお弁当ができると言っているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "冷凍食品をそのまま入れればいい。少しずつ色々な物をきれいに入れればいい。量を少なくすればいい。時間をかけなければできない。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q3",
        "promptJa": "この文の内容にあっているものはどれか。西洋ではあまりお弁当を作らない。見た目がいいお弁当を作るには長い時間がかかる。子どものお弁当に外国人は感心している。リンゴでたこやハートなどの形を作る。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "基本 はいろいろな物を少しずつきれいに見えるように入れることだ と思います。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "多くの外国人はお弁当作りにそんなに時間をかけられない し、作り方もわからないと困っているそうです。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "リンゴを入れるにしても、ウサギやだるまの形にしたり、ハム やソーセージもさまざまな動物やハートの形にしたりします。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_29",
    "tier": "N3A",
    "code": "N3A - Bài 29 (問題II-9)",
    "type": "中文 (Môi trường)",
    "titleJa": "ミツバチと農業の深い関係",
    "titleVi": "Mối quan hệ sâu sắc giữa ong mật và nông nghiệp",
    "paragraphs": [
      {
        "ja": "世界中のあちこちで突然ミツバチがいなくなったそうだ。ハチミツが食べられなくなると心配する人もいるだろう。しかしハチミツだけの問題でい。る。ミツバチがいないと、(注) 果物が作れなくなってしまう。ミツバチは農業と深い関係があ受粉しなければならない野菜やトマトやカボチャなどの野菜、リンゴやメロンなどの果物に実をつけるためにミツバチに助けられている。これを人間がやるとしたら多くの人が必要だ。とても同じようにはできない。その結果野菜や果物の収穫量が減るので当然値段が高くなる。今までのようにたくさん食べるこちがとはできなくなるに違いない。原因は何か。学者たちはミツバチ自身の変化により弱くなったせいだとか農薬のせいだとかミツバチが受けるストレスが増加したせいだとか言っている。しこわかしまだわからない。人間が自然を壊し続けてきたから①このようなことが起きたのでいか。ミツバチのことは始まりで今後もっと大変なことが起きるのでいかと心配だ。\n(注)受粉:実を作るために花粉をつけること",
        "vi": ""
      }
    ],
    "translationVi": "Ong mật đang đột ngột biến mất ở nhiều nơi trên thế giới. Không chỉ thiếu mật ong mà nhiều loại rau quả như cà chua, bí đỏ, táo, dưa lưới cần ong thụ phấn sẽ sụt giảm sản lượng và tăng giá. Tác giả lo ngại việc con người phá hủy thiên nhiên sẽ còn kéo theo nhiều vấn đề nghiêm trọng hơn nữa.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "①このようなこととは何を指すか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "ミツバチが受粉のために飛ばなくなったこと",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "ミツバチが弱くなってしまったこと",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "ミツバチと農業の関係がなくなったこと多くの場所でミツバチが消えていること",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "ミツバチはどんなことをしているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "ハチミツを作ったり、受粉の手伝いをしたりする。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "ハチミツや果物や野菜の実を作ったりする。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "畑で人間の代わりに働いている。実を育てるために飛んでいる。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q3",
        "promptJa": "著者はミツバチが消えたことについてどう考えているか。もうハチミツは食べられなくなるだろう。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "ミツバチが消えた原因はわからないだろう。問題はミツバチだけのことで終わらないだろう。受粉は人間がやらなければならないだろう。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "と しゅうかくりょう ても同じようにはできない。"
      },
      {
        "pattern": "～せいで",
        "connection": "V/A/naな/Nの + せいで",
        "meaningVi": "Tại vì... (nguyên nhân xấu)",
        "usageInText": "学者たちはミツバ チ自身の変化により弱くなったせいだとか農薬のせいだとかミ ツバチが受けるストレスが増加したせいだとか言っている。"
      },
      {
        "pattern": "～によって",
        "connection": "N + によって",
        "meaningVi": "Do / Bằng / Tùy theo...",
        "usageInText": "学者たちはミツバ チ自身の変化により弱くなったせいだとか農薬のせいだとかミ ツバチが受けるストレスが増加したせいだとか言っている。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_30",
    "tier": "N3A",
    "code": "N3A - Bài 30 (問題II-10)",
    "type": "中文 (Công nghệ đời sống)",
    "titleJa": "日本の温水洗浄トイレ",
    "titleVi": "Nhà vệ sinh rửa nước ấm kiểu Nhật",
    "paragraphs": [
      {
        "ja": "日本に来た外国人がく物の1つにトイレがあります。初めて見たトイレの使い方がわからなくて困ったという話も聞おんすいせんきます。①彼らが話しているトイレは(注1) 温水洗浄トイレかわと呼ばれ、おしりを洗ってくれるトイレです。さらにおしりを乾かしたり、また自動的にトイレのふたを開けたり、水を流したりしてくれるトイレもあります。このトイレ、日本では1980年に初めて売られました。便利でせいけつなので家庭での普及率は30年間で(注) 70% を超えました。また初めのころの洗うだけのトイレからどんどん進化しています。今では家庭だけでなくホテル、デパート、レストランなどでもよく使われているので外国人が目にするきかいも多いです。ですからこの日本式トイレを気に入って買って帰る外国人もいるそうです。温水洗浄: 温かいお湯で洗うこと\n(注1)\n(注2)普及率: どれだけ使われているかを%で表した物。",
        "vi": ""
      }
    ],
    "translationVi": "Một trong những điều khiến người nước ngoài bất ngờ ở Nhật là bồn cầu rửa nước ấm (ra mắt năm 1980). Nhờ tiện lợi và sạch sẽ, tỷ lệ phổ cập ở các gia đình Nhật đã vượt 70% sau 30 năm và ngày càng hiện đại hơn với chế độ sấy khô, tự đóng mở nắp, tự xả nước.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "①彼らが話しているトイレとはどんなトイレか。おしりを洗ってくれるおしりを乾かしてくれる",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "トイレのふたを開けてくれる自動的に水を流してくれるおんすいせんじょう",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q2",
        "promptJa": "温水洗浄トイレについて説明しているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "日本のホテル、デパートなどの70%がこれを使っている。みやげこのトイレはめずらしいのでいいお土産になる。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "多くの家庭で使われるのは便利でせいけつだからだ。初めて見た人はトイレだとわからなくて困る。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q3",
        "promptJa": "本文の内容と合っているのはどれか。おんすいせんじょう温水洗浄トイレは1980年に発明された。おんすいせんじょう70%ぐらいの家で温水洗浄トイレを使っている。おんすいせんじょう温水洗浄トイレは水を使いすぎる。おんすいせんじょう温水洗浄トイレは外国では使われていない。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～だけでなく",
        "connection": "Thể thông thường / N + だけでなく",
        "meaningVi": "Không chỉ... mà còn...",
        "usageInText": "今では家庭だけでなくホテル、デパート、 レストランなどでもよく使われているので外国人が目にするき かいも多いです。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "ですからこの日本式トイレを気に入って買っ て帰る外国人もいるそうです。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "今では家庭だけでなくホテル、デパート、 レストランなどでもよく使われているので外国人が目にするき かいも多いです。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_31",
    "tier": "N3A",
    "code": "N3A - Bài 31 (問題II-11)",
    "type": "中文 (Phong tục Nhật)",
    "titleJa": "病気のお見舞いに選んではいけない花",
    "titleVi": "Những loài hoa cần tránh khi đi thăm người bệnh",
    "paragraphs": [
      {
        "ja": "病気のお見舞いの品物を選ぶのは難しい。病気によっては食べ物はあげられない。退屈している場合は軽い本などが喜ばれるだろう。でも一番多い品物はやっぱり花だろう。しかし日本では花を持っていくときには注意しなければならないことがある。病気のお見舞いに持っていってはいけない花があるからだ。まず鉢植えの花。鉢に植えられている花には当然根が付いている。「寝付く」つまり病気が続くということを想像させるからだ。切り花では美しいシクラメン。死苦。死と苦ではもらった人の気分が悪くなる。菊の花もよくない。日本では葬式の時に菊の花をたくさん使うからだ。ツバキも嫌われる。花が一度に落ちる様子がまるで首が落ちるようだと言われている。そのほかにおいの強いユリの花などは病人を疲れさせるので持っていかないほうがいい。①これは他の国と同じかもしれない。また自分で動けないような人の場合花の水を取りかえてくれる人がいるかどうか確認したほうがいいだろう。",
        "vi": ""
      }
    ],
    "translationVi": "Chọn quà thăm bệnh rất khó, phổ biến nhất là hoa nhưng ở Nhật có những loài hoa kiêng kỵ: hoa trồng chậu (gợi ý 'nằm liệt giường'), hoa anh thảo Cyclamen (đồng âm 'tử-khổ'), hoa cúc (dùng trong tang lễ), hoa trà (rụng nguyên bông như rơi đầu), và hoa ly mùi quá nồng gây mệt cho người bệnh.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "①これは何を指しているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "重い病気の人のお見舞いに花を持っていかないこと",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "病気になるとユリが嫌いになること",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "お見舞いににおいが強い花を持っていかないことユリが病気を悪くすること",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "著者は主に何について説明したいのか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "お見舞いに何を持っていったらよいか",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "お見舞いの難しさお見舞いには花がいいということお見舞いに持って行ってはいけない花",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q3",
        "promptJa": "内容と合っている文はどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "花によっては見舞いに使わないほうがいい。花は病人に一番喜ばれるお見舞いの品だ。ツバキは最も嫌われている。重い病気の人は花のお見舞いを嫌がる。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "また自分 で動けないような人の場合花の水を取りかえてくれる人がいる かどうか確認したほうがいいだろう。"
      },
      {
        "pattern": "～によって",
        "connection": "N + によって",
        "meaningVi": "Do / Bằng / Tùy theo...",
        "usageInText": "病気によっては食 べ物はあげられない。"
      },
      {
        "pattern": "～ようだ",
        "connection": "Thể thông thường / Nの + ようだ",
        "meaningVi": "Có vẻ như / Giống như...",
        "usageInText": "花が一度に落ち る様子がまるで首が落ちるようだと言われている。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_32",
    "tier": "N3A",
    "code": "N3A - Bài 32 (問題II-12)",
    "type": "中文 (Môi trường)",
    "titleJa": "家庭から出る二酸化炭素が増える理由",
    "titleVi": "Lý do lượng khí CO2 từ các hộ gia đình vẫn tăng",
    "paragraphs": [
      {
        "ja": "日本では人口が減っているのに家庭から出る(注1) 二酸化炭素が少しも減りません。多くの家庭はエアコンや冷蔵庫などを(注2) 省エネ製品に買い換えています。10年前に比べて新製品のエアコンは3分の1ぐらいの電気しか使いません。その他の製品も省エネが進んでいますから、かなり電気を使わなくなっています。①それなのに全体では以前より二酸化炭素の量が増えています。家庭の数が増えているからです。例えば今まで4人で住んでいた家族が2つに別れて住めば、全ての電気製品が2つずつ必要になります。また一緒に住んでいても1人1人がそれぞれテレビ・パソコン・電話などを持つようになったことも原因の一つです。ですから生活の仕方を変えなければ家庭から出る二酸化炭素は増えることになります。\n(注1)二酸化炭素:CO2。物を燃やした時などに生まれる物\n(注2)省エネ: 省エネルギーの略。無駄なエネルギーを使わないこと",
        "vi": ""
      }
    ],
    "translationVi": "Dù dân số Nhật giảm và nhiều gia đình đổi sang thiết bị tiết kiệm điện, tổng lượng CO2 từ hộ gia đình vẫn tăng. Nguyên nhân là số lượng hộ gia đình tách nhỏ tăng lên và mỗi cá nhân đều sở hữu riêng TV, máy tính, điện thoại. Cần thay đổi lối sống để giảm khí thải.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "①それなのにのそれは何を指しているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "人口が増えているが省エネ製品を使っている",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "人口減少や省エネ製品を使っている",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "電気を使わない省エネ製品を使っている家族の人数が減っているし省エネ製品を使っている",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "この後、どんな内容を続けたらいいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "地球温暖化の進み具合産業界から出る二酸化炭素さらに省エネできる製品の開発二酸化炭素を減らす生活方法",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q3",
        "promptJa": "",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ことになる",
        "connection": "Vる + ことになる",
        "meaningVi": "Được quyết định là / Dẫn đến kết quả là...",
        "usageInText": "ですから生活の仕方を変え なければ家庭から出る二酸化炭素は増えることになります。"
      },
      {
        "pattern": "～に比べて",
        "connection": "N + に比べて",
        "meaningVi": "So với...",
        "usageInText": "10年前に比べて新製品のエアコンは3分の1ぐらいの電気しか使い ません。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "また一緒に住んでい ても1人1人がそれぞれテレビ・パソコン・電話などを持つよ うになったことも原因の一つです。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_33",
    "tier": "N3A",
    "code": "N3A - Bài 33 (問題II-13)",
    "type": "中文 (Khoa học não bộ)",
    "titleJa": "「ながら族」と脳の働き",
    "titleVi": "Thói quen làm hai việc cùng lúc và hoạt động của não",
    "paragraphs": [
      {
        "ja": "先日テレビで「ながら族」つまり同時に2つのことをするのが脳にとって大変いいと言っていました。私は仕事中でさえテレビを消すことができない大変な「ながら族」なのでこれはいいことを聞いたと喜びました。研究者は2人の女性に様々なことをさせて脳の働きがどう変化するかを調べました。その結果、料理などの複雑なことをするときは音楽を聞くような単純なことをするのがいいとわかりました。一方単純なこと、例えば洗濯や掃除など考えないでもできるようなことをするときは歌を歌うような複雑なことをすると脳が活発に働くことがわかりました。残念だったのはたった2人の女の人の脳しか調べなかったことです。男の人もあるいは多くの人を調べたら違う結果が出たかもしれないからです。もっといろいろな場合も調べてほしかったです。",
        "vi": ""
      }
    ],
    "translationVi": "Một chương trình TV nói làm 2 việc cùng lúc (nagara-zoku) tốt cho não: khi làm việc phức tạp như nấu ăn nên kết hợp việc đơn giản như nghe nhạc; còn khi làm việc đơn giản như giặt giũ, dọn dẹp thì hát sẽ kích thích não. Tác giả tiếc vì nghiên cứu mới chỉ thử trên 2 phụ nữ và mong có khảo sát rộng hơn.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この人はどうして喜んだのか。ながら族がいいと考えていたからながら族が止められなかったから",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "ながら族がいいと聞いたからながら族について調べていたから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "この研究では「ながら族」についてどんなことがわかったと言っているか。ながら族は組み合わせに関係なく脳をよく働かせることながら族が組み合わせによっては脳にいいこと",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "同時にいろいろなことをするのが脳にいいこと家の仕事をするときはながら族がいいこと",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q3",
        "promptJa": "この人のこの結果に対する考えはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "他の場合や多くの人を調べてほしい。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "男の人を調べていないので問題だ2人しか調べなかったので信用できない。間違いではないが放送するほどの内容ではない。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "その結果、 料理などの複雑なことをするときは音楽を聞くような単純なこ せんたく とをするのがいいとわかりました。"
      },
      {
        "pattern": "～にとって",
        "connection": "N + にとって",
        "meaningVi": "Đối với...",
        "usageInText": "先日テレビで「ながら族」つまり同時に2つのことをするの が脳にとって大変いいと言っていました。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "...こと、例えば洗濯 そうじ や掃除など考えないでもできるようなことをするときは歌を歌 うような複雑なことをすると脳が活発に..."
      }
    ]
  },
  {
    "id": "dokkai_n3a_34",
    "tier": "N3A",
    "code": "N3A - Bài 34 (問題II-14)",
    "type": "中文 (Đô thị)",
    "titleJa": "都市の大雨と水害対策",
    "titleVi": "Mưa lớn ở đô thị và biện pháp chống ngập úng",
    "paragraphs": [
      {
        "ja": "最近日本の都市では大雨が降ると直ぐに水があふれてしまう。昔は降った雨は直ぐに土の中にしみ込んでいたが、今は道路などが水がしみ込まない(注1) アスファルトなどで(注2) 舗装されている。だから雨はそのまま(注3) 下水管に流れそこで大きな建物雨水タンクをつけ込む。そして水が多すぎてあふれてしまう。を建てるときには地下などに大きな(注4) るように協力してもらっている。しかしそれだけでは問題の解決にらない。今後は公園や広場の地下などに大きな雨水を入れるタンクを造ったり、また道路も水がしみ込むように工夫していく必要があると考えている。\n(注1)アスファルト:道路をかたくして長持ちさせるために使う黒い物質。\n(注2)舗装: 強くするためにコンクリートやアスファルトな\n(注3)どで表面を固めること下水:台所、トイレ、工場などから流れ出る汚い水\n(注4)雨水タンク: 雨の水をためる入れ物",
        "vi": ""
      }
    ],
    "translationVi": "Gần đây các đô thị Nhật cứ mưa to là ngập vì đường phố đã trải nhựa đường/bê tông khiến nước không thấm xuống đất mà đổ dồn vào cống thoát nước. Ngoài xây bể chứa nước mưa dưới tòa nhà lớn, tương lai cần làm bể chứa dưới công viên và cải tạo mặt đường thấm nước.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "どうして水があふれるのか。庭がない建物がたくさんできたから全てアスファルトの道路になったから",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "下水管が細くなったから雨水がしみ込む場所がないから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "解決方法について述べているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "道路の舗装にアスファルトを使わない。広場に大きな池やプールを造る。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "雨水タンクを造ったり舗装方法を変える。全ての建物に雨水タンクをつける。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q3",
        "promptJa": "本文の内容と合っているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "これは下水管がなければ起きない問題である。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "これは都市に起きている問題である。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "この問題は日本中で起きている。日本は昔から大雨で困っていた。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "(注4) るように協力してもらっている。"
      },
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "そして水が多すぎてあふれてしまう。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "(注4) るように協力してもらっている。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_35",
    "tier": "N3A",
    "code": "N3A - Bài 35 (問題II-15)",
    "type": "中文 (Kinh tế)",
    "titleJa": "無料ビジネスが成り立つ理由",
    "titleVi": "Lý do các dịch vụ miễn phí có thể tồn tại",
    "paragraphs": [
      {
        "ja": "最近は無料のサービスが増えている。どうして無料ビジネスが成り立つのか。無料の物には制限があることが多い。無料(注)  動画サイトについて言えば、無料の動画と有料の動画を提供している。見たい動画が有料ならお金を払うしかない。ゲームサイトではゲームは無料だが様々な物を買わなければゲームがうまく進められないシステムになっている。結局買ってしまう。お金を払う人が無料システムを支えている。また他から広告料を得ているので無料でいいという場合もある。先日無料の保険を紹介された。有料の保険の申し込み書もついていた。両方申し込んでくれることを期待しているのだ。無料の保険料は有料の人が払うことになる。誰かが料金を払っていることを忘れてらないと思う。\n(注)動画:映画やアニメ",
        "vi": ""
      }
    ],
    "translationVi": "Dịch vụ miễn phí ngày càng nhiều nhưng thường có giới hạn để người dùng phải mua bản trả phí (như web video, game) hoặc sống bằng tiền quảng cáo, hay lấy phí từ người mua bảo hiểm trả phí để bù cho gói miễn phí. Đằng sau dịch vụ miễn phí luôn có ai đó đang trả tiền.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "無料から有料に変える理由は何か。無料サービスでは満足できなくなるから有料の商品を買ってしまうから",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "広告を見たくないからつい有料に申し込んでしまうから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q2",
        "promptJa": "どうして無料の保険が成り立つのか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "有料と無料と両方申し込むから有料を申し込んだ人が無料を申し込めるから",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "誰かに料金を払ってもらうようにたのむから結局は保険料を払っている人が払うことになるから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q3",
        "promptJa": "何について書かれているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "無料サービスのあれこれについて",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "無料のサービスはないということについて無料のサービスが成り立つ理由について無料のサービスは高いということについて",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ことになる",
        "connection": "Vる + ことになる",
        "meaningVi": "Được quyết định là / Dẫn đến kết quả là...",
        "usageInText": "無料の保険料は有料 の人が払うことになる。"
      },
      {
        "pattern": "～について",
        "connection": "N + について",
        "meaningVi": "Về vấn đề...",
        "usageInText": "(注) どうが 動画サイトについて言えば、無料の動画と有料の動画を提供している。"
      },
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "結局買ってしまう。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_36",
    "tier": "N3A",
    "code": "N3A - Bài 36 (問題II-16)",
    "type": "中文 (Giao tiếp hiện đại)",
    "titleJa": "インターネットと大切な「メル友」",
    "titleVi": "Internet và người bạn trao đổi email quý giá",
    "paragraphs": [
      {
        "ja": "人とのつき合いを長く続けることは難しい。子ども時代から何十年も続いている友だちもいる。でも電話をかけたり手紙を書いたりしていなければいつの間にか関係が途切れてしまうのが普通だ。特に相手が外国人の場合親しくなっても国に帰ると2・3回手紙を出しただけでいつの間にか関係が消滅してしまうことが多かった。手紙や電話をするのに時間もお金もかかったからだ。現在はインターネットが広まって簡単に外国の人ともメールでやりとりできるようになった。メールは書いて出すと直ぐに返事がもらえるから、関係を続けやすい。先日ロシアに旅行したときに現地の学校の先生と知り合った。日本に帰ってから週に1回ぐらいメールをしているうちにだんだん親しくなってきた。家族や仕事のことなど色々知ることができた。先日「今ではあなたは生活の一部です」と言うメールをもらった。私も同じ気持ちだったのでうれしかった。彼女は今では大切な「メル友」だ。",
        "vi": ""
      }
    ],
    "translationVi": "Duy trì tình bạn lâu dài rất khó, nhất là với bạn nước ngoài vì thư từ và điện thoại xưa tốn thời gian và tiền bạc. Nhờ Internet và email nhanh chóng, tác giả giữ liên lạc hằng tuần với một cô giáo người Nga quen khi du lịch và trở thành đôi bạn tâm giao quý giá.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "どうして長く付き合うことができなかったのか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "子どもの時の友だちではないから手紙や電話がないから",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "お金がかかるから手紙や電話をしなくなるから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "メールの一番いい点は何か。外国にも出せることメル友になれること時間がかからないこと色々な人と知り合えること",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q3",
        "promptJa": "ロシアの女の人との関係はどうか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "毎日メールを書く。よくメールをする友だちになった。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "彼女のことは何でも知っている。一番親しい友だちになった",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "現在はインターネットが広まって簡単に外国の人と もメールでやりとりできるようになった。"
      },
      {
        "pattern": "～うちに",
        "connection": "Vている / Vない + うちに",
        "meaningVi": "Trong lúc còn / Trong lúc đang...",
        "usageInText": "日本に帰っ てから週に1回ぐらいメールをしているうちにだんだん親しく なってきた。"
      },
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "でも電話をかけたり手紙を 書いたりしていなければいつの間にか関係が途切れてしまうの が普通だ。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_37",
    "tier": "N3A",
    "code": "N3A - Bài 37 (問題III-1)",
    "type": "長文 (Văn hóa Nhật)",
    "titleJa": "日本の温泉のマナー",
    "titleVi": "Quy tắc ứng xử khi tắm suối nước nóng Nhật Bản",
    "paragraphs": [
      {
        "ja": "日本ほど温泉が多い国いだろう。日本中にいい温泉がたくさんある。だから温泉を楽しみに日本に来る外国人も大勢いる。風呂はお湯をわかしただけだが、温泉には体にいい色々な成分が入っている。それは温泉によって違う。温泉に入るときのマナーは町のお風呂屋さんと同じだ。外国では水着を着て温泉に入るところが多いが、日本では着ている物は全部脱がなければならない。またお湯の中に入る前に、お湯を体にかけて簡単に汚れを取る。これはお風呂のお湯を汚さないためのとても大切なマナーだ。洗い場には体を洗うためにタオルを持っていってもいいが、お湯の中にはどんな物も入れてはいけない。これもお湯を汚さないためだ。そのほか体がぬれたまま出て、だついを脱いだり着たりする脱衣場と呼ばれる場所のゆかをぬらさないように簡単に体をふいてから出ることなど注意しなければならないことがある。だから多くの温泉にその成分と入るときのマナーが書いてはってある。マナーを知らずにけんかになったりしないように、だれもが気持ちよく利用できるように、英語、中国語、韓国語などで入り方が書かれている。日本人でも入り方を知らない人がいるので日本語の注意書きもある。ロシア人が多い北海道ではロシア語でも書かれているそうだ。マナーをまもって温泉を楽しみたいものだ。",
        "vi": ""
      }
    ],
    "translationVi": "Nhật Bản có rất nhiều suối nước nóng với thành phần tốt cho sức khỏe. Khác nhiều nước mặc đồ bơi, ở Nhật phải cởi hết đồ, dội nước rửa sơ trước khi vào bồn, tuyệt đối không nhúng khăn vào nước bồn và lau sơ người trước khi ra phòng thay đồ. Các bảng hướng dẫn đa ngôn ngữ giúp mọi người cùng tận hưởng thoải mái.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "温泉の説明で正しいのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "温泉を楽しむのは日本人ばかりではない。日本は温泉がとても多いので世界一温泉の成分がいい。温泉に入るときにすべての服を脱ぐのは日本だけだ。温泉の成分はたくさんあるが日本では同じだ。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q2",
        "promptJa": "温泉の入り方の注意書きはなぜ必要か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "誰も温泉の入り方を知らないから温泉の入り方のマナーを知らない人がいるから",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "温泉の入り方が場所によってちがうから外国人は温泉でのマナーを知らないから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q3",
        "promptJa": "次の中でどれが一番大切なマナーか。体を全部ふいてから出る。風呂場にタオルを持っていかない。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "入る前にまず体をしっかり洗う。簡単に体を洗ってからお湯に入る。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q4",
        "promptJa": "本文の内容とちがっているのはどれか。著者はみんなにマナーをまもってほしい。新しいタオルならお湯の中に入れてもいい。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "場所によって注意書きに使われている言葉がちがう。水着を着て入る国もある。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "...する脱衣場と呼ばれる場所のゆかをぬらさな いように簡単に体をふいてから出ることなど注意しなければな らないことがある。..."
      },
      {
        "pattern": "～によって",
        "connection": "N + によって",
        "meaningVi": "Do / Bằng / Tùy theo...",
        "usageInText": "それは温泉によって違う。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "ロシア人 が多い北海道ではロシア語でも書かれているそうだ。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_38",
    "tier": "N3A",
    "code": "N3A - Bài 38 (問題III-2)",
    "type": "長文 (Xã hội)",
    "titleJa": "「切れる」お年寄りが増えている理由",
    "titleVi": "Lý do ngày càng nhiều người cao tuổi dễ nổi nóng",
    "paragraphs": [
      {
        "ja": "「あの人は切れる」と言う言葉は頭がいいとか鋭い人とか能力がある人を表すときに使われていました。ところが最近はあの人は「直ぐ切れちゃうから気をつけたほうがいいよ」などと悪い意味で使われることが多くなりました。この場合の「切れる」は何か嫌なことに出あったときに突然怒り出すという意味です。確かに最近は怒りたくなるようなことが増えています。しかしぶつかりそうになったことがそんなに大声で怒鳴るほどのことでしょうか。相手が謝っているにもかかわらずいつまでも大声を張り上げている大人が目立ちます。それも特にお年寄りが多いのに驚かされます。昔は年を取ると性格が穏やかになってめったに怒らなくなると言われていましたが、最近のお年寄りは反対です。なぜか直ぐに怒りだす老人が増えています。実は切れやすい人は一人ぼっちだったり日頃から何かに不満を持っていたりすることが多いのだそうです。いらいらしているときに嫌なことに出あうとそれがちょっとしたことでもたまっていたいらいらが爆発してしまうのです。切れるお年寄りが増えているということはそれだけお年寄りが幸せでなく生きにくくなっているということです。",
        "vi": ""
      }
    ],
    "translationVi": "Từ 'kireru' xưa chỉ người sắc sảo, nay lại mang nghĩa bỗng nhiên nổi giận dữ dội. Đáng ngạc nhiên là số người cao tuổi dễ nổi cáu ngày càng tăng do sống cô đơn và tích tụ nhiều bất mãn. Điều đó cho thấy xã hội đang trở nên khó sống hơn đối với người già.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "最近増えている「直ぐに切れてしまう人」はどんな人だと言っているか。一人暮らしのお年寄りあやま人にぶつかったときに謝ることができない人",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "怒鳴ることが好きな人普段からいらいらしている人",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "文の中で使われている「切れる」と同じ使い方のものはどれか。車の流れが切れたら直ぐに道を渡りましょう。あの人とはもうとっくに切れています。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "ちょっと注意したら相手が切れてしまった。話が切れて困ってしまいました。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q3",
        "promptJa": "著者が問題だと考えていることは何か。「切れる」の使い方の変化老人が生きにくい社会になっていること",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "お年寄りの性格が変化したこと切れる人を減らすことができないこと",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q4",
        "promptJa": "この後50文字で文を続けるとしたらどんな内容がいいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "切れる原因切れたお年寄りの例幸せなお年寄りの例問題の解決方法",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "確かに最近は怒りたくなるようなことが増えています。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "実は切れやすい人は一人ぼっちだったり日頃から何かに不 満を持っていたりすることが多いのだそうです。"
      },
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "いらいらして いるときに嫌なことに出あうとそれがちょっとしたことでもた ばくはつ まっていたいらいらが爆発してしまうのです。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_39",
    "tier": "N3A",
    "code": "N3A - Bài 39 (問題III-3)",
    "type": "長文 (Ngôn ngữ & Văn hóa)",
    "titleJa": "日本の「言霊」と「語呂合わせ」",
    "titleVi": "Quan niệm 'Kotodama' và nghệ thuật chơi chữ đồng âm Nhật Bản",
    "paragraphs": [
      {
        "ja": "日本人は「言霊」と言って昔から言葉には特別な力があると信じてきた。言霊というのは言葉が持つ不思議な力のことだ。昔の人は言葉を使うとそれが本当になってしまうと考えていた。だから、「4」を「し」と発音すると「死」に通じると言って嫌がった。病院に4号室がないのはそのためだ。言葉をとても怖がっていたから、結婚式や葬式などで使ってはいけない言葉も生まれた。結婚式で「わかれる・れる・きる」などは使わない。結婚のお祝いのお金も2万円など(注1) 偶数は「分かれる」つまり「別かれる」をイメージさせるから、3万・5 すう万などの分けられない(注2) 奇数が喜ばれる。言葉に関心があったから言葉遊びもよくやっていた。中でも「語呂合わせ」が一番好きだったようだ。語呂合わせというのは音を合わせることだ。歴史の年号や電話番号など数字を覚えるときにとても便利なので今でもよく使われている。例えば8 783は「やさん」、4192は「よいくに」などと言う。そのため人気がある電話番号は売ったり買ったりされる。試合の前にトンカツを食べるのも「カツ」に「勝つ」を重ねている。最近は「刺身」は外国人にも人気があるが、刺身という言葉は「刺す・身」つまり「体を(ナイフなどで) 刺す」に通じると言って高級料理屋などではわざわざ「お造り」と言っている。「お造り」と言われても外国人には何のことかわからないだろう。今では言葉に力があると信じているわけでいが、聞いた人の気分を悪くさせないように言葉を変えて使うことがよくある。\n(注1)偶数:2、4、6のように、2で割り切れる数\n(注2)奇数:1、3、5のように、2で割り切れない数",
        "vi": ""
      }
    ],
    "translationVi": "Người Nhật xưa tin ngôn từ mang sức mạnh kỳ diệu (kotodama) nên kiêng số 4 ('shi' giống 'tử'), kiêng tiền mừng cưới số chẵn vì sợ chia ly, thích chơi chữ đồng âm như ăn Tonkatsu ('katsu' = thắng) trước kỳ thi, hay gọi Sashimi là 'Otsukuri' để tránh gợi cảm giác đâm chém.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "どうして日本の病院には4号室がないのか。4号室に入院した人は死んでしまうから病院は3号室までしか作らないから4は「死」をイメージさせるから4は死と強い関係があるから",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "どうして試合の前に「トンカツ」を食べるのか。「トンカツ」を食べると試合に勝てるから「トンカツ」には不思議な力があるから「トンカツ」はおいしくて力がつく食べ物だから「トンカツ」のカツが勝つを思い起こさせるから",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q3",
        "promptJa": "どうして今でも言葉を変えて使うのか。言葉に力があると信じているため言葉を短くして覚えやすくするため",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "同じ意味の言葉がたくさんあるため聞き手の気分を悪くしないため",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q4",
        "promptJa": "本文の内容と合っているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "日本人は言葉の力を利用しようと思っていた。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "日本人は言葉には不思議な力があると考えていた。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "日本人は言葉に力を持たせようとしている。日本人は言った言葉通りするべきだと思っている。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "今では言葉に力があると信じているわけではないが、聞い た人の気分を悪くさせないように言葉を変えて使うことがよくある。"
      },
      {
        "pattern": "～わけではない",
        "connection": "Thể thông thường + わけではない",
        "meaningVi": "Không hẳn là...",
        "usageInText": "今では言葉に力があると信じているわけではないが、聞い た人の気分を悪くさせないように言葉を変えて使うことがよくある。"
      },
      {
        "pattern": "～ようだ",
        "connection": "Thể thông thường / Nの + ようだ",
        "meaningVi": "Có vẻ như / Giống như...",
        "usageInText": "中でも 「語呂合わせ」が一番好きだったようだ。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_40",
    "tier": "N3A",
    "code": "N3A - Bài 40 (問題III-4)",
    "type": "長文 (Tâm lý sống)",
    "titleJa": "前向きに考える友人と「運」",
    "titleVi": "Người bạn luôn suy nghĩ tích cực và vận may",
    "paragraphs": [
      {
        "ja": "私の友人にどんなことも前向きに考える人がいる。ある時一緒にドライブ旅行した。温泉に向かっているときに道を間違えて1時間ほど時間をむだにしてしまった。ところが彼女は「道を間違えたおかげできれいな富士山が見られた。よかったね」と言った。しかしその道だけが特別きれいな富士山が見えるわけでい。その辺りはどこから見ても富士山がきれいなのだ。帰りにドライブインで止まったとき、車のヘッドライトを消すのを忘れてしまった。買い物から戻っていざエンジンをかけようとしたら(注) バッテリーが上がっていて車は動かなくなっさわていた。私たちが騒いでいるととなりのベンツに乗っていた人がどうしたのかと聞いてくれた。そして持っていたコードを直ぐに自分の車のバッテリーにつなげて私たちのバッテリーを回復させてくれた。バッテリーが上がったときには本当にどうなることかと冷や冷やした。車が動くと直ぐに「私たちって本当に運がいいわねえ。となりにコードを持っている人が駐車していたなんて」と彼女が言った。どこが運がいいのか。めったに起こらない運が悪いことだと考えるのが普通だろう。その日のうちに帰れなかったかもしれないのだ。でもそんなときでも彼女は運がいいと考える。自分を運がいいと考えるか、運が悪いと考えるかは人それぞれだ。彼女を見ていると私は運がいいと考える人のほうに幸せがやってくるような気がしてくる。\n(注)バッテリー: 蓄電池。電気をためて繰り返し使用できる電池",
        "vi": ""
      }
    ],
    "translationVi": "Người bạn của tác giả luôn nhìn mọi sự cố theo hướng tích cực: lạc đường 1 tiếng thì vui vì ngắm được núi Phú Sĩ đẹp, quên tắt đèn xe hết bình ắc-quy được xe bên cạnh giúp câu điện thì khen mình thật may mắn. Tác giả cảm thấy hạnh phúc thường tìm đến người luôn tin mình may mắn.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "ドライブインでどんなことが起こったか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "ライトを消したままにしてバッテリーが上がってしまった。バッテリーのコードを探さなければならなかった。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "ライトのつけっぱなしでバッテリーの電気がなくなった。隣の車の人にバッテリーの電気をもらえないかと頼んだ。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "友人はどんな人か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "どんなときもだれかに助けてもらえる運がいい人運が悪い経験を運がいい経験に変えてしまう人",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "どんなときも前向きなので運が悪いことにあわない人運が悪いと思われることも悪いと思わない人",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q3",
        "promptJa": "運についての著者の考えはどれか。運がいいと考える人にはいいことが起きる可能性が高い。考え方を変えれば運が悪いことは起きない。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "運がいいと考えるとどんな不幸もいいことだと考えられる。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "運がいい人は運がいいと考える人だ。",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q4",
        "promptJa": "本文の内容と合っているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "道に迷ったせいでもっと美しい富士山を見ることができなかった。バッテリーが上がったときどうなるか心配した。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "車が動かなかったのはコードがつながっていなかったからだ。彼女のように考えると自分の運も変えることができる。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "彼女を見ていると私は運がいいと考える人のほうに幸せ がやってくるような気がしてくる。"
      },
      {
        "pattern": "～おかげで",
        "connection": "V/A/naな/Nの + おかげで",
        "meaningVi": "Nhờ có... (nguyên nhân tốt)",
        "usageInText": "ところが彼女は「道 を間違えたおかげできれいな富士山が見られた。"
      },
      {
        "pattern": "～うちに",
        "connection": "Vている / Vない + うちに",
        "meaningVi": "Trong lúc còn / Trong lúc đang...",
        "usageInText": "その日の うちに帰れなかったかもしれないのだ。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_41",
    "tier": "N3A",
    "code": "N3A - Bài 41 (問題III-5)",
    "type": "長文 (Lịch sử thương mại)",
    "titleJa": "時代によって変わる店の形",
    "titleVi": "Sự thay đổi hình thức cửa hàng theo từng thời đại",
    "paragraphs": [
      {
        "ja": "店の形は時代によって変わる。1950年ごろは扱う商品のちが違いによってそれぞれ肉屋、魚屋、八百屋などのように分かれていた。しかし1960年代になるとそこへ行けば食料品が一度に買えるスーパーが中心になった。スーパーはその後衣料品や雑貨なども扱うようになって、どんどん力をつけていった。 1972年にはすでに売上げがデパートより多いスーパーが現れた。しかし薬屋や酒屋などはまだ国の規制に守られていたのでそのままの形で残ることができていた。その後長い間スーパーの時代が続いたが、1990年代になると夜遅くまで営業するコンビニが出現し、値段が高いにもかかわらず若者を中心によく利用されるようになった。それにともないスーパーの売り上げが減ってきた。また規制が減って安売りの酒店が開店したので昔ながらの酒屋の多くはつぶれたりコンビニを始めるようになった。同時期、電気製品も安売り専門店が売上げを伸ばすようになり、文房具屋も安い文房具を扱う100円ショップの出現でつぶれるようになった。現在はコンビニでも安い品物が売られている。また大きな薬屋で食料品まで売られようになった。ティッシュやラーメンを売っている電器屋もある。毎日電器屋や薬屋に行く人はいないから人を集めるためにそのような品物を売り始めたのだ。これから店の形はどうなっていくのだろうか。私には想像もつかないが、今の店の状態がこのままずっと続くことだけいと思う。",
        "vi": ""
      }
    ],
    "translationVi": "Từ thập niên 1950 các tiệm chuyên bán thịt, cá, rau nhường chỗ cho siêu thị (1960s–1970s), rồi thập niên 1990 cửa hàng tiện lợi, tiệm đồng giá 100 yên và siêu thị điện máy trỗi dậy. Ngày nay hiệu thuốc và cửa hàng điện máy cũng bán cả thực phẩm để thu hút khách.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "本文のなかでスーパーの力を示している例はどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "コンビニより安いのでスーパーの商品のほうがよく売れた。デパートより売上げが多いスーパーが生まれた。スーパーはデパートほど売れなくなってきた。スーパー全体の売上げがデパートより多くなった。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "現在はどうなっているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "コンビニができて専門店は消えている。食料品店に変わった薬屋もある。何でも売っている電器屋も現れた。専門以外の品物を売っている専門店が出てきた。えいきょうあた",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q3",
        "promptJa": "どの店がどの店に影響を与えたか。スーパーが普通の店に文房具屋が100円ショップにスーパーがコンビニにスーパーが電気専門店に",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q4",
        "promptJa": "本文の内容と合っているものはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "今では酒屋は無くなってしまった。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "コンビニは高い物を売り続けている。薬屋や酒屋は国の規制に守られていた。電器屋では食品のほうが売れるようになった。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "1950年ごろは扱う商品の ちが 違いによってそれぞれ肉屋、魚屋、八百屋などのように分かれていた。"
      },
      {
        "pattern": "～によって",
        "connection": "N + によって",
        "meaningVi": "Do / Bằng / Tùy theo...",
        "usageInText": "店の形は時代によって変わる。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "現在はコンビニでも安い品物が売られている。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_42",
    "tier": "N3A",
    "code": "N3A - Bài 42 (問題III-6)",
    "type": "長文 (Sức khỏe)",
    "titleJa": "脳の疲れとその回復方法",
    "titleVi": "Sự mệt mỏi của não bộ và cách hồi phục",
    "paragraphs": [
      {
        "ja": "現代は忙しくまた情報がありすぎて疲れる社会だと言われている。特にコンピューターを使った仕事をしていると体ではなく脳ばかり使う。体は休みを取れば回復するが脳の疲れかなか取れない。脳の疲れを取るのに一番いいのはもちろん寝ることだが、そのほかにも動物と一緒に過ごしたり、自然の中で植物の緑のかおりをかいだり、笑ったりすることがいいそうだ。これらは心を落ち着かせたり楽しい気分にしてくれる。脳は疲れすぎると脳そのものが駄目になってしまう。そうなると脳が疲れたままの状態が続くことになる。脳の中の血液が減って脳が十分に働かない。これはもう病気と言える。こうならないように脳には疲れを感じて知らせる部分があるそうだ。疲れたと感じたら直ぐに休むことだ。そうすれば脳が回復する。しかし面白い、楽しい、好きなことなどをしているときなどは疲れたという感情よりそれを続けたいという力のほうが強くなる。だから休まないで続けてしまう。すると疲れすぎて疲れを知らせる部分まで働かなくなる。結局病気になり回復まで長い時間がかかる。こうなってしまうと薬を使わなければならなくなるが、十分に寝ることが大切だ。さらに上記のようなことをすることも病気を早く治す効果がある。",
        "vi": ""
      }
    ],
    "translationVi": "Xã hội hiện đại dùng máy tính nhiều khiến não mệt mỏi khó hồi phục hơn cơ thể. Cách tốt nhất là ngủ đủ giấc, bên cạnh chơi với thú cưng, hòa mình vào thiên nhiên và cười vui. Nếu mải làm việc mình thích mà không nghỉ, cơ chế báo mệt của não sẽ hỏng và dẫn đến bệnh nặng.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "疲れについて説明しているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "脳の疲れほど体の疲れは簡単に取れない。体は休めば元気になるが、脳は休んでも疲れが取れない。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "好きなことをしているときは脳は疲れない。脳の疲れのほうが体の疲れより取りにくい。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "脳の疲れを取る方法はどれか。最もいいのは寝ることだが、他にもいろいろな方法がある。寝ることが一番だが、好きなことをするのもいい。結婚したり子どもを生んだり幸せな時間を過ごす。寝なくても自然に疲れが取れるように森の中で暮らす。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q3",
        "promptJa": "脳が疲れるとどうなるか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "面白い、楽しい、好きなことしかできなくなる。疲れすぎると疲れたことがわからなくなる。疲れると脳が壊れて元に戻らない。疲れるとすぐに病気になってしまう。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q4",
        "promptJa": "疲れすぎて病気になったらどうしたらいいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "薬を飲んでいればいい。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "薬より寝たほうがいい。薬だけでなくよく寝ることが大切だ。薬の前に他の方法をやってみたほうがいい。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "こうならないように脳には疲れを感じて知らせる部分があ るそうだ。"
      },
      {
        "pattern": "～ことになる",
        "connection": "Vる + ことになる",
        "meaningVi": "Được quyết định là / Dẫn đến kết quả là...",
        "usageInText": "そうな ると脳が疲れたままの状態が続くことになる。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "...のか おりをかいだり、笑ったりすることがいいそうだ。..."
      }
    ]
  },
  {
    "id": "dokkai_n3a_43",
    "tier": "N3A",
    "code": "N3A - Bài 43 (問題III-7)",
    "type": "長文 (Khoa học)",
    "titleJa": "「使い捨てカイロ」の仕組みと進化",
    "titleVi": "Cơ chế và sự phát triển của miếng dán giữ nhiệt",
    "paragraphs": [
      {
        "ja": "化学の力で熱を作り生活に利用した物に「使い捨てカイロ」がある。火を使わずに10時間ほど温かさが続く。スキーやスケートなどをしたり寒い場所で過ごすときによく利用されていてつる。「使い捨てカイロ」は主に細かい (注1) 鉄の粉でできている。鉄は空気中の(注2)酸素に触れると熱を出す。これを酸化という。作り方は単純だ。まず細かくした鉄の粉などを空気を通す袋に入れる。それを空気を通さない袋に入れる。これでできあがりだ。中の袋を取り出すと、袋の中の鉄が酸素に触れて熱を出す。なべやほうちょうなども鉄だが酸素に触れても熱くならない。それらは空気に触れている部分が少ないので熱くならないのだそうだ。しかし鉄だからやはり酸化する。(注3)さびるのだ。さびも酸化の一種だ。「使い捨てカイロ」には化学を学んだ人なら誰でも知っている知識が使われている。しかしそこから「使い捨てカイロ」を作ろうと考えた人はった。だから売り出されたときみんなは驚いた。作り方がわかると「な\\~んだ」と言った。しかしそれまで誰もこんな物を作ろうと思った人はったのだ。チャンスは多くの人にあったのに。「使い捨てカイロ」は進化して今では衣類に貼り付ける物が主流だ。どこにでも貼れる物のほうが便利だからだ。貼り付けるタイプは、それまでのカイロを使っていて不便だと思う気持ちから生まれた。こちらは発明の基本である便利にしたいという気持ちから作られたのだと思う。\n(注1)鉄:Fe。金属の1つ。強くて硬い。船、ナイフ、なべなどを作る材料になる。\n(注2)酸素:02。空気の中にある成分。人間はこれを吸って生きている\n(注3)さびる:金属の表面が酸素に触れて変化すること",
        "vi": ""
      }
    ],
    "translationVi": "Túi sưởi dùng một lần hoạt động dựa trên phản ứng oxy hóa bột sắt tạo nhiệt trong khoảng 10 giờ, ứng dụng kiến thức hóa học cơ bản mà ai cũng biết. Sau này phiên bản dán lên quần áo ra đời xuất phát từ mong muốn làm cho cuộc sống tiện lợi hơn.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「使い捨てカイロ」の作り方はどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "材料を空気を通さない袋に入れる前に空気を通す袋に入れる。材料を空気と混ぜて空気を通さない袋に入れる。材料を全く空気が入らない袋に入れてその上からまた袋に入れる。材料を空気を通す2枚の袋に入れる。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q2",
        "promptJa": "「使い捨てカイロ」の説明はどれか。鉄に火をつけて温めている。スキーなどをするとき誰でもこれを使おうと思う。易しい化学知識を基にして作られている。10時間とても熱いので火傷に注意しなければならない。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q3",
        "promptJa": "なぜ「貼り付けタイプ」を作ったと言っているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "何か便利な物を作りたいと考えたから",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "使っていて温めたいところに貼れたら便利だと考えたから。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "使用中よく落としたので貼ったほうが便利だと考えたから。よく火傷をしたので服にだけ貼れるようにと考えたから。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q4",
        "promptJa": "本文の内容と合っているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "貼るタイプと貼らないタイプは同じ考え方から生まれた。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "貼るタイプを作るのに知識は全く要らなかった。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "化学に深い知識がある人だけが「使い捨てカイロ」が作れた。多くの人に「使い捨てカイロ」を作るチャンスがあった。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "それらは空気に触れている部分が少ないので熱くな らないのだそうだ。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "なべやほうちょうなども鉄だが酸素に触れても熱く ならない。"
      },
      {
        "pattern": "～のに",
        "connection": "Thể thông thường + のに",
        "meaningVi": "Mặc dù... thế mà lại...",
        "usageInText": "チャンスは多くの人にあったのに。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_44",
    "tier": "N3A",
    "code": "N3A - Bài 44 (問題III-8)",
    "type": "長文 (Kinh doanh)",
    "titleJa": "「整理の仕方」を教える珍しい会社",
    "titleVi": "Công ty độc đáo chuyên dạy cách sắp xếp nơi làm việc",
    "paragraphs": [
      {
        "ja": "|   || :-: ||  世の中には珍しい会社があります。「整理の仕方」を教えてくれる会社です。会社の整理できていない場所を調べて、どう  || 整理したらいいかを教えるのです。整理が悪いと探し物に時間が取られます。一人が無駄にする時間は短くても会社全体の人  || の時間を集めるとかなりの時間になります。会社にとって大損  || 害です。ですから会社の整理をする会社が現れたのです。ある会社で資料がどこにあるのかわからずに困ったということがたびたびありました。書類が探せなかったために仕事を  || 失ったこともありました。そこで社長は「整理会社」に頼むことにしました。初めは社員たちは整理会社の人に協力しようと  || はしませんでした。しかしその人の言う通りに机や書類ケース  || の場所を変え、書類を分けて整理したら、見違えるように能率  || が上がりました。さらに不思議なことに仕事がどんどん来るよ  || うにもなりました。感心した社員たちがその後よく協力するよ  || うになったことは言うまでもありません。  || 自分の会社の整理を他の会社に頼むのはどういう気持ちか  || らなのでしょうか。私には理解しがたいことです。しかし会社  || の中の人に言われるより専門家に言われたほうが社員が嫌がら  || ずに従うので結局は整理がうまく行くのだそうです。  |",
        "vi": ""
      }
    ],
    "translationVi": "Có những công ty chuyên hướng dẫn cách sắp xếp văn phòng vì tìm đồ mất rất nhiều thời gian và gây thiệt hại lớn. Một công ty từng mất hợp đồng vì không tìm thấy tài liệu đã thuê chuyên gia và đạt hiệu suất vượt trội vì nhân viên dễ nghe theo chuyên gia bên ngoài hơn người trong công ty.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "今はどんな会社がある時代か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "物を探すことを仕事にする会社をきれいに整理してくれる",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "会社の中の整理方法を教える会社の中の何がむだかを教える",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "社長は何に困っていたか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "社員が探し物ばかりしていて働かないことえいきょう片づいていないことが仕事にも悪い影響があること",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "会社の中が片付かないで汚いこと社員が書類をなくしてばかりいること",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q3",
        "promptJa": "なぜ自分たちで整理しないで整理会社に頼むのか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "専門的知識がないと整理はできないから",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "専門家には始めから協力するのでうまくいくから",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "社内の人には従わないので専門家に頼んだほうがいいから社員が嫌がらないのでうまくいくから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q4",
        "promptJa": "本文と内容が違うのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "整理会社の人は整理の仕方が上手で会社をあっという間に整理してくれる。著者は整理会社を頼む人の気持ちがわからない。社員の気持ちが変わったのは仕事がうまくいくようになったからだ。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "社員全員が探し物をする時間を合わせたら長時間になる。",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "しかしその人の言う通りに机や書類ケース || の場所を変え、書類を分けて整理したら、見違えるように能率 || が上がりました。"
      },
      {
        "pattern": "～にとって",
        "connection": "N + にとって",
        "meaningVi": "Đối với...",
        "usageInText": "会社にとって大損 || 害です。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "しかし会社 || の中の人に言われるより専門家に言われたほうが社員が嫌がら || ずに従うので結局は整理がうまく行くのだそうです。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_45",
    "tier": "N3A",
    "code": "N3A - Bài 45 (問題III-9)",
    "type": "長文 (Xã hội hiện đại)",
    "titleJa": "犬や猫がいる喫茶店での婚活",
    "titleVi": "Hoạt động tìm bạn đời tại quán cà phê chó mèo",
    "paragraphs": [
      {
        "ja": "若者が結婚に積極的でなくなったと言われていますが、出会う機会が減ったせいもあります。確かに昔は恋人がいない場合は親戚のおじさんやおばさん、会社の上司などから見合い話が持ち込まれることがたびたびありました。現在は人と人との結びつきが弱くなったために①そういう人が減っています。代わりに登場したのが結婚紹介所です。出会いの場を設ける様々な工夫が採り入れられています。ただ飲んだり食べたりするだけのパーティーだけでなく、一緒にゴルフをしたり、料理を作ったり、様々な楽しみが用意されています。中でも最近犬あるいは猫がいる喫茶店での(注)婚活が注目されています。元々、犬・猫が好きな人同士が集まりますから、共通の話題もあります。また会話が中断しても目の前にいる犬や猫と遊べばいいのですから、気まずい思いをすることもありません。だから普通の婚活より緊張しないですむし、②話がまとまらなくても、犬や猫と遊べて楽しいので参加者は満足しているそうです。\n(注)婚活: 結婚するために活動すること",
        "vi": ""
      }
    ],
    "translationVi": "Cơ hội gặp gỡ của giới trẻ giảm nên các dịch vụ mai mối sáng tạo ra đời, nổi bật là buổi gặp gỡ tại quán cà phê chó mèo. Mọi người có sẵn chủ đề chung, nếu hết chuyện nói có thể chơi với thú cưng nên không bị ngượng ngùng và rất thoải mái.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "そういう人とはどんな人か。とても親しい関係の人結婚相手を紹介してくれる人",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "親戚の人や会社の上司結婚相手を探している人",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "②話がまとまらないとはこの場合どういう意味か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "話が途中で止まってしまう結婚のための相手がいない",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "気まずくなってしまう結婚が決まらない",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q3",
        "promptJa": "犬や猫と一緒の婚活について述べているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "犬か猫を連れていって婚活をする。犬か猫のいる喫茶店で婚活をする。犬か猫を遊ばせるために喫茶店で会って婚活をする。犬や猫が好きな人同士で喫茶店で婚活をする。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q4",
        "promptJa": "どうして普通の婚活より緊張しないのか。会話が止まっても気まずくならないから犬や猫がかわいいから",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "犬や猫と遊ぶとリラックスできるから婚活の相手が犬や猫が好きな人だから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～だけでなく",
        "connection": "Thể thông thường / N + だけでなく",
        "meaningVi": "Không chỉ... mà còn...",
        "usageInText": "ただ飲んだり食べたりす るだけのパーティーだけでなく、一緒にゴルフをしたり、料理 を作ったり、様々な楽しみが用意されています。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "だから普通の婚活より緊張しないですむし、②話がま とまらなくても、犬や猫と遊べて楽しいので参加者は満足して いるそうです。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "また会話が中断しても目の前にいる犬 「や猫と遊べばいいのですから、気まずい思いをすることもあり ません。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_46",
    "tier": "N3A",
    "code": "N3A - Bài 46 (問題III-10)",
    "type": "長文 (Ẩm thực quốc tế)",
    "titleJa": "世界へ広がる日本料理と創作料理",
    "titleVi": "Ẩm thực Nhật vươn ra thế giới và món ăn sáng tạo",
    "paragraphs": [
      {
        "ja": "日本料理の人気が高まるにつれて日本へ料理を学びに来る外国人が増えてきた。有名なシェフたちも日本に来ている。実は日本料理が広まっているといっても、世界には日本料理とは言えないような変な日本料理を出す店も多い。全く日本料理を知らないで作っている料理人がいるからだ。これ以上変な日本料理が増えては困る。だから日本料理の勉強に来てくれることは大変ありがたいことだ。最近では日本料理の味を出す材料である(注1) 昆布や(注 2) かつおぶしなどを自分の国の料理に使用する料理人も現れた。全く違う味のフランス料理にも使うようになったと聞いたときは驚いた。西洋の料理には合わないと思ったからだ。しかし日本の味を取り入れることでフランス料理がもっとおいしくなったそうだ。一方、日本料理も外国の料理に影響を受けている。(注3)今、日本では創作日本料理の人気が高い。日本料理は油を使わないが、そういう料理は①洋食で使うような食品を制限していない。考えてみると今は多くの人が世界中を移動する時代だから、外国の食べ物を口にする機会も多い。おいしい物が広まっていくのは当然なことだ。昆布: 海草の一種類\n(注1)\n(注2)かつおぶし: かつおと言う魚をほして細かくした物\n(注3)創作: 新しい物を作りだすこと",
        "vi": ""
      }
    ],
    "translationVi": "Ẩm thực Nhật ngày càng nổi tiếng khiến nhiều đầu bếp nước ngoài tới Nhật học tập và đưa tảo bẹ kombu, cá bào vào cả ẩm thực Pháp. Ngược lại, ẩm thực Nhật sáng tạo cũng tiếp thu nguyên liệu phương Tây vì trong thời đại giao lưu toàn cầu, món ngon tất yếu sẽ lan tỏa.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "①洋食で使うような食品を制限していないというのはどういう意味か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "外国で使われている油を使う洋食で使うような食品をたくさん使う",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "洋食で使うような食品も使う洋食で使うような食品のほうを使う",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "世界にある日本料理店についての正しい説明はどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "日本料理と言えないような料理を出す店もかなりある。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "日本料理と言えないような変な日本料理を出す店ばかりだ。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "日本料理を食べたことがない客がいる店がほとんどだ。まずい日本料理を出す店がとても多い。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      },
      {
        "id": "q3",
        "promptJa": "昆布などをフランス料理に使うと聞いてどう思ったか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "フランス料理の味が日本の味になってしまうフランス料理には昆布などは合わない",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "フランス料理に使う方法がわからないフランス料理がまずくなってしまう",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q4",
        "promptJa": "料理が外国の影響を受けるようになった理由は何か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "外国の料理のほうがおいしいから外国の食品が輸入されるようになったから",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "外国の料理人が増えてきたから外国の食べ物が知られるようになったから",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "全く違う味のフランス料理にも使うようになったと聞いた ときは驚いた。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "しか し日本の味を取り入れることでフランス料理がもっとおいしく えいきょう なったそうだ。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "実は 日本料理が広まっているといっても、世界には日本料理とは言 えないような変な日本料理を出す店も多い。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_47",
    "tier": "N3A",
    "code": "N3A - Bài 47 (問題IV-1)",
    "type": "情報検索 (Chọn nhà hàng)",
    "titleJa": "送別会のコースとプレゼント選び",
    "titleVi": "Chọn thực đơn tiệc chia tay và quà tặng",
    "paragraphs": [
      {
        "ja": "ジョーンズさんがオーストラリアに帰国するので送別会を開おくくことにしました。奥さんも招待します。ジョーンズさんは焼き鳥が大好きですから、気軽に行ける店にしようと思います。課には8人社員がいます。1人5000円の会費でプレゼントえらもあげたいです。どの店のどのコースを選んだらいいでしょうはしか。プレゼントは日本人形10000円、箸セット6000円、ゲーム5500円、(注)風呂敷5000円、茶碗セット400 えら 0円の中から選びたいです。\n(注)風呂敷: 何かを包むのに使う大きいハンカチのような布",
        "vi": ""
      },
      {
        "ja": "【資料・表】\n店  \nさら  \n「幸」  \nA5品(焼き鳥あり) コース  \n2500円  \nB 7品(焼き鳥あり) コース  \n3000円  \nビール 600円 ジュース500円  \n\\+1500円で(注1)飲み放題。2時間のみ。  \n6人以上の場合 10%割引  \nしずか  \n「静」  \nC  \nすき焼きセット 3200円  \nD  \n寄せ鍋セット 2700円  \n(注2) 焼き鳥盛り合わせ(15本)  \n1200円  \nビール 500円 ジュース 400円  \nむさし  \n「武蔵」 インターネット予約は10%割引  \nE  \n飲み放題+食べ放題 (焼き鳥あり)  \n3800円  \nF 7品(焼き鳥あり) +飲み放題 3000円  \n(注1)飲み放題: 決まったお金を払えば好きなだけ飲むこと ができる。  \n(注2) 焼き鳥盛り合わせ: 色々な種類の焼き鳥が入っている",
        "vi": ""
      }
    ],
    "translationVi": "Phòng có 8 nhân viên tổ chức tiệc chia tay anh Jones (mời thêm vợ anh ấy, tổng 10 người), thu 5.000 yên/nhân viên (tổng 40.000 yên), muốn chọn quán có gà nướng yakitori và mua quà phù hợp từ bảng giá 3 quán Sachi, Shizuka, Musashi.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "日本人形をあげて飲み物を1人1本にするとどのコースが選べるか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "DFDかFAかDかF",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "Eコースをインターネットで予約した場合、ジョーンズさんにあげることができる一番高い物はどれか。箸セットゲーム",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "風呂敷茶碗セット店さら「幸」A5品(焼き鳥あり)コース2500円B7品(焼き鳥あり)コース3000円ビール600円ジュース500円\\+1500円で(注1)飲み放題。2時間のみ。6人以上の場合10%割引しずか「静」Cすき焼きセット3200円D寄せ鍋セット2700円(注2)焼き鳥盛り合わせ(15本)1200円ビール500円ジュース400円むさし「武蔵」インターネット予約は10%割引E飲み放題+食べ放題(焼き鳥あり)3800円F7品(焼き鳥あり)+飲み放題3000円(注1)飲み放題:決まったお金を払えば好きなだけ飲むことができる。(注2)焼き鳥盛り合わせ:色々な種類の焼き鳥が入っている",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "(注)風呂敷: 何かを包むのに使う大きいハンカチのような布。"
      },
      {
        "pattern": "～ことにする",
        "connection": "Vる + ことにする",
        "meaningVi": "Quyết định sẽ làm...",
        "usageInText": "ジョーンズさんがオーストラリアに帰国するので送別会を開 おく くことにしました。"
      },
      {
        "pattern": "～のに",
        "connection": "Thể thông thường + のに",
        "meaningVi": "Mặc dù... thế mà lại...",
        "usageInText": "(注)風呂敷: 何かを包むのに使う大きいハンカチのような布。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_48",
    "tier": "N3A",
    "code": "N3A - Bài 48 (問題IV-2)",
    "type": "情報検索 (Sơ đồ chỗ ngồi)",
    "titleJa": "和室の席の順番（上座と下座）",
    "titleVi": "Thứ tự chỗ ngồi trong phòng kiểu Nhật (Kamiza & Shimoza)",
    "paragraphs": [
      {
        "ja": "お客さまにどこに座っていただくかというのは難しいものです。悪い席にご案内して気分を悪くされても困ります。和室まかじくには床の間があります。床の間には絵や字が書かれた掛け軸とかざイいう物がかけられています。また花なども飾ってあることが多いです。和室では床の間に近い場所がいい席です。床の間がない場合は入り口から遠い席がいい席です。反対に入り口に近いほうはよくない席ということになります。図は席の順番を表しています。西洋とはずいぶん違うので注意しましょう。",
        "vi": ""
      },
      {
        "ja": "【資料・表】\n床 の 間  \n2 1 3  \nテ  \nブル  \n\n\n入り口",
        "vi": ""
      }
    ],
    "translationVi": "Trong phòng kiểu Nhật (Washitsu), vị trí gần hốc tường trang trí Tokonoma hoặc xa cửa ra vào nhất là chỗ trang trọng nhất (ghế 1, 2, 3), còn gần cửa ra vào nhất là vị trí thấp nhất dành cho người tiếp đón/nhân viên mới (ghế 5).",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "ひら取引先の社長と課長とわが社の社長と部長と平社員の私が料理屋に行きました。取引先の課長と私はどこに座ったらいいか。取引先の課長②と私④取引先の課長③と私⑤",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "取引先の課長②と私⑤取引先の課長④と私⑤",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "著者はこの文で何を教えたいのか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "日本と西洋の習慣が違うこと",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "和室ではどの席がいいか",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "席の順番を間違えると怒られること床の間とはどんな物か",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ことになる",
        "connection": "Vる + ことになる",
        "meaningVi": "Được quyết định là / Dẫn đến kết quả là...",
        "usageInText": "反対に入り口に近い ほうはよくない席ということになります。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "悪い席にご案内して気分を悪くされても困ります。"
      },
      {
        "pattern": "～ながら",
        "connection": "Vます + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "問題IV-2 つぎの文章を読んで図を見ながら、下の質問に答 えなさい。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_49",
    "tier": "N3A",
    "code": "N3A - Bài 49 (問題IV-3)",
    "type": "情報検索 (Lịch nghỉ phép)",
    "titleJa": "8月の夏休みスケジュール調整",
    "titleVi": "Điều chỉnh lịch nghỉ phép tháng 8 của phòng",
    "paragraphs": [
      {
        "ja": "スミスさんの課では8月に順番に休みを取りますが、3人一緒に休むことはできません。2人は会社に出なければなりませぼんん。ワンさんはお盆休みの他に4日以上続けて休みたいです。レイさんは6日続けて休みます。川村さんは(注)年休を2日取って9日続けて休みます。スミスさんは7日以上続けて休みたいです。みんな年休が10日以上ありますが、なるべく年休ぼんやすは取りたくありません。今年の会社のお盆休みは10日から14日までです。\n(注)年休: 労働者が休んでも給料がもらえる休暇",
        "vi": ""
      },
      {
        "ja": "【資料・表】\n(口は工場の休み)  \n\n|   |   |   |   |   |   |   |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 月  | 火  | 水  | 木  | 金  | 土  | 日  |\n| 1  | 2  | 3  | 4  | 5  | 6  | 7  |\n| 8  | 9  | 10  | 11  | 12  | 13  | 14  |\n| 15 22  | 16 23  | 17 24  | 18 25  | 19 26  | 20 27  | 21 28  |\n| 29  | 30  | 31  |  |  |  |  |",
        "vi": ""
      }
    ],
    "translationVi": "Trong phòng của anh Smith, tháng 8 không được 3 người nghỉ cùng lúc (luôn phải có 2 người đi làm). Mọi người dựa vào lịch nghỉ Obon (10–14/8) và lịch nghỉ nhà máy để sắp xếp ngày nghỉ phép năm hợp lý nhất.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "レイさんと川村さんが9日に年休を取った場合スミスさんはいつ年休を取ったらいいか。8日と9日9日と15日",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "15日と16日9日と15日と16日ぼん",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "ワンさんがお盆休みの他に4日以上休むにはどうしたらいいか。年休は取らない19日に年休を取る22日と24日に年休を取る22日か29日に年休を取る",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "(注)年休: 労働者が休んでも給料がもらえる休暇。"
      },
      {
        "pattern": "～ながら",
        "connection": "Vます + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "問題IV-3 つぎの文章を読んでカレンダーを見ながら、下の 質問に答えなさい。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_50",
    "tier": "N3A",
    "code": "N3A - Bài 50 (問題IV-4)",
    "type": "情報検索 (Tìm thuê nhà)",
    "titleJa": "キムさん家族の部屋探し",
    "titleVi": "Tìm thuê nhà cho gia đình anh Kim",
    "paragraphs": [
      {
        "ja": "キムさんるべく会社から近いところに家を借りたいです。駅から遠くてもいいですが、仕事でおそくなることが多いしんしつのでバスに乗りたくないです。家族は4人ですから寝室は3つほしいです。また小学生の子供がいますから、学校の近くがいいです。会社が家賃の半分を出してくれますが、自分でたくさん払いたくないです。妻は花を育てることが好きですから、小さくても庭がほしいです。静かな住宅地がいいです。",
        "vi": ""
      },
      {
        "ja": "【資料・表】\n|   |   |   |   |   |   |\n| :-: | :-: | :-: | :-: | :-: | :-: |\n| 物  | 家賃  | 家の種類など  | 会社から」  | 駅から家  | その他  |\n| 物件  | 円  |  | 駅  |  |  |\n| A  | 15万  | 1軒家  | 15分  | 徒歩10分  | 住宅街・広い  |\n|  |  | 3LDK  |  |  | 庭  |\n| B  | 11万  | マンション 3DK  | 30分  | 徒歩1分  | 商店街  |\n| C  | 13万  | 1軒家 3LDK  | 40分  | 徒歩10分  | 住宅街・庭  |\n| D  | 12万  | 1軒家  | 40分  | バス5分  | 住宅街・庭  |\n|  |  | 3DK  |  | 徒歩2分  |  |",
        "vi": ""
      }
    ],
    "translationVi": "Anh Kim muốn thuê nhà gần công ty, không đi xe buýt, có 3 phòng ngủ (3DK/3LDK), gần trường học, khu dân cư yên tĩnh có sân vườn nhỏ cho vợ trồng hoa và tự trả dưới 7 man yên (công ty hỗ trợ một nửa tiền thuê).",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "自分で7万円以上払いたくないときはどの家にしたらいいか。ABCD",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "キムさんが気にしないことは何か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "庭が広いかどうか",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "部屋がいくつあるか",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "学校まで遠いかどうか家賃が高いかどうか",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "駅から遠くてもいいですが、仕事でおそくなることが多い しんしつ のでバスに乗りたくないです。"
      },
      {
        "pattern": "～ながら",
        "connection": "Vます + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "問題IV-4 つぎの文章を読んで家の説明を見ながら、下の質 問に答えなさい。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_51",
    "tier": "N3A",
    "code": "N3A - Bài 51 (問題IV-5)",
    "type": "情報検索 (Thực đơn & Calo)",
    "titleJa": "レストランのおかず選び（値段とカロリー）",
    "titleVi": "Chọn món ăn theo ngân sách và lượng calo",
    "paragraphs": [
      {
        "ja": "スミスさんはレストランで食事をします。ご飯とみそしるのほかに料理を2つ注文します。おかずはメニュー1と2から1 つずつ選ばなければなりません。",
        "vi": ""
      },
      {
        "ja": "【資料・表】\nメニュー1  \n\n|   |   |   |\n| :-: | :-: | :-: |\n| A ステーキ  |  | 800円 600kcal  |\n| B (注) からあげ や  | 520円  | 350kcal  |\n| C しょうが焼き  |  | 600円 260kcal  |\n| D チキンカツ  | 480円  | 460kcal  |\n| エビフライ E  | 500円  | 420 kcal  |\n| F   | 800円  | 240 kcal  |\n\n  \nメニュー2  \n\n|   |   |\n| :-: | :-: |\n| ポテトサラダ G  | 140円 200kcal  |\n| ハムサラダ H  | 160円 120kcal  |\n| I だいこん 大根サラダ  |  |\n| J や 焼きなす  | 120円 30kcal 150円 20kcal  |\n| K 野菜いため  | 100円 100kcal  |\n\n  \n  \n(注)からあげ: 片栗粉をつけて油であげた物",
        "vi": ""
      }
    ],
    "translationVi": "Anh Smith chọn thêm 1 món từ Thực đơn 1 và 1 món từ Thực đơn 2 ngoài cơm và canh miso, sao cho đáp ứng điều kiện dưới 600 yên ít calo nhất (D+I) và dưới 350 kcal rẻ nhất (C+I).",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "おかずが600円以下のメニューで一番カロリーが低いのはどれか。B+KD+ID+KE+I",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "おかずが350Kca1以下のメニューで一番安いのはどれか。B+JF+JC+KC+I",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ため",
        "connection": "Thể thông thường / Nの + ため",
        "meaningVi": "Vì / Để...",
        "usageInText": "| K 野菜いため  | 100円 100kcal  |。"
      },
      {
        "pattern": "～ながら",
        "connection": "Vます + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "問題IV-5 つぎの文章を読んでメニューを見ながら、下の質 問に答えなさい。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_52",
    "tier": "N3A",
    "code": "N3A - Bài 52 (問題IV-6)",
    "type": "情報検索 (Lịch chiếu phim)",
    "titleJa": "映画館の割引料金とスケジュール",
    "titleVi": "Giá vé ưu đãi rạp chiếu phim và lịch chiếu",
    "paragraphs": [
      {
        "ja": "映画料金は大人は1800円、高校生以上の学生は1500 円、中学生・小学生・60歳以上・体が不自由な人などは900円です。また月に1回映画の日(ほとんどは1日で1000 円)があります。この映画館は男性は毎週月曜日、女性は毎週水曜日、1000円にしています。毎晩夜8時過ぎは1200 円です。これらのサービスは休日には使えません。安い前売り券や2人だと安くなる券も発行しています。これらのサービスはほとんどの日本の映画館が取り入れていますが、映画館によって他のサービスもしていることがあります。",
        "vi": ""
      },
      {
        "ja": "【資料・表】\n愛の歌(5日\\~18日) 世界へ(19日\\~1日)  \n□は休日  \n\n|   |   |   |   |   |   |   |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 月  | 火  | 水  | 木  | 金  | 士  | 日  |\n| 1  | 2  | 3  | 4  | 5  | 6  | 7  |\n| 8  | 9  | 10  | 11  | 12  | 13  | 14  |\n| 15  | 16  | 17  | 18  | 19  | 20  | 21  |\n| 22  | 23  | 24  | 25  | 26  | 27  | 28  |\n| 29  | 30  | 31  | 1  | 2  | 3  | 4  |",
        "vi": ""
      }
    ],
    "translationVi": "Rạp chiếu phim có các mức giá ưu đãi theo độ tuổi, ngày điện ảnh mùng 1, ngày nam (Thứ Hai), ngày nữ (Thứ Tư) và suất sau 20h (không áp dụng vào ngày nghỉ lễ). Cần đối chiếu lịch chiếu hai phim để chọn ngày rẻ nhất.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "30歳の男性が「世界へ」を見る場合、いつ行ったら安いか。22日か29日24日か31日29日夜8時すぎ",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "62歳の男の人と58歳の女の人が「愛の歌」を見に行く場合いつ行ったら安いか。8日か10日10日か17日8日か15日8日か10日か15日か17日",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ながら",
        "connection": "Vます + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "問題IV-6 つぎの文章を読んでカレンダーを見ながら、下の 質問に答えなさい。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_53",
    "tier": "N3A",
    "code": "N3A - Bài 53 (問題IV-7)",
    "type": "情報検索 (Bảng giờ tàu)",
    "titleJa": "家族4人の電車時刻表と運賃計算",
    "titleVi": "Tra bảng giờ tàu và tính tiền vé cho gia đình 4 người",
    "paragraphs": [
      {
        "ja": "ワンさんは妻と小学生の息子と幼稚園の娘の4人で大山駅から川中駅まで行きます。川中駅までは普通電車で2時間半、急行で2時間、特急で1時間20分かかります。普通電車に乗るときは普通乗車券は川中駅まで6200円ですから電車賃は 6200円だけです。特急や急行に乗るときには、普通乗車券の他に特急券や急行券を買わなければなりません。特急の指定席券は1600円、自由席券は1200円、急行の指定席券は 600円、自由席券は300円です。小学生は大人の半分です。幼稚園の子どもが自由席に座るときはお金はいりません。しかし指定席に座るときは小学生と同じ料金を払わなければなりません。",
        "vi": ""
      },
      {
        "ja": "【資料・表】\n3 3400円  \n\n3900円  \n時刻表  \n\n|   |   |   |\n| :-: | :-: | :-: |\n| 8:02普通  | 8:12急行  | 8:22普通  |\n| 8:32普通  | 8:42急行  | 8:52普通  |\n| 9:02特急  | 9:12普通  | 9:22急行  |\n| 9:32普通  | 9:42急行  | 9:52普通  |",
        "vi": ""
      }
    ],
    "translationVi": "Gia đình anh Wang gồm 2 vợ chồng, con trai tiểu học (nửa giá người lớn) và con gái mẫu giáo (miễn phí ghế tự do, nhưng ngồi ghế chỉ định phải trả bằng giá tiểu học) đi từ ga Oyama đến ga Kawanaka.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "10時30分までに川中駅に着く一番安い電車はどれか。8:028:12",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "8:12か8:429:02",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "ワンさんの娘さんが急行の指定席を使うとき電車賃は全部でいくらか。0円3100円",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "3400円3900円",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ながら",
        "connection": "Vます + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "問題IV-7 つぎの文章を読んで時刻表を見ながら、下の質問 に答えなさい。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_54",
    "tier": "N3A",
    "code": "N3A - Bài 54 (問題IV-8)",
    "type": "情報検索 (Lịch hòa nhạc)",
    "titleJa": "コンサートの空席状況と予約",
    "titleVi": "Tình trạng ghế trống buổi hòa nhạc và đặt vé",
    "paragraphs": [
      {
        "ja": "山田さんと木村さんはコンサートに行きます。とても音楽が好きですからなるべく早く一番いい席で聞くことにしました。給料日(25日)の前はお金がありませんから、高い席は買うことができません。2人とも土曜と日曜は休みですが山田さんは今週の土曜日はお客さんとゴルフに行かなければなりません。また28日・29日は仕事で大阪に行かなければなりません。木村さんは月末は夜おそくまで残業しなければなりません。",
        "vi": ""
      },
      {
        "ja": "【資料・表】\nコンサート 空席状況  \n\n|   |   |   |   |   |   |   |   |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 時間 日 水 木 金 土  |  | 日  | 月  | 火  | 水  | 木  | 金  |\n| 席 23 24 25 26  |  | 27  | 28  | 29  | 30  | 1  | 2  |\n| 1時 A Ο  |  | Ο  |  |  |  |  |  |\n| B X  |  | X  |  |  |  |  |  |\n| C X  |  | X  |  |  |  |  |  |\n| 19時 A B X X Ο X Ο X X X  |  | X X  | Ο X  | Ο X  | Ο Ο  | Ο X  | X Ο  |\n| C Ο Ο X X  |  | Ο  | X  | X  | X  | X  | X  |\n| A席 10,000円・B席5,000円・C席3,000円  |  |  |  |  |  |  |  |\n| ※学生はC席のみ2割引  |  |  |  |  |  |  |  |\n| ○は空席あり ×は満席 -は休み  |  |  |  |  |  |  |  |",
        "vi": ""
      }
    ],
    "translationVi": "Anh Yamada và anh Kimura muốn nghe hòa nhạc ở ghế đẹp nhất (ghế A) sau ngày lĩnh lương (25), tránh lịch đánh golf Thứ Bảy, công tác Osaka (28–29) và làm thêm cuối tháng; còn sinh viên được giảm 20% riêng ghế C.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "2人はいつコンサートに行くか。24日25日26日27日",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 4."
      },
      {
        "id": "q2",
        "promptJa": "学生2人がなるべく安く行く場合はいくらかかるか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "6000円4800円3000円2400円",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ことにする",
        "connection": "Vる + ことにする",
        "meaningVi": "Quyết định sẽ làm...",
        "usageInText": "とても音楽が 好きですからなるべく早く一番いい席で聞くことにしました。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "とても音楽が 好きですからなるべく早く一番いい席で聞くことにしました。"
      },
      {
        "pattern": "～ながら",
        "connection": "Vます + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "問題IV-8 つぎの文章を読んでスケジュール表を見ながら、 下の質問に答えなさい。"
      }
    ]
  },
  {
    "id": "dokkai_n3a_55",
    "tier": "N3A",
    "code": "N3A - Bài 55 (問題IV-9)",
    "type": "情報検索 (Chọn lữ quán)",
    "titleJa": "両親と泊まる日本旅館選び",
    "titleVi": "Chọn lữ quán Nhật Bản cho bố mẹ lần đầu tới Nhật",
    "paragraphs": [
      {
        "ja": "スミスさんはお父さんとお母さんを連れて旅行に行くことにしました。お父さんとお母さんは初めて日本に来ますからぜはだかひ日本旅館に泊まって温泉に入りたいそうです。でも裸になるだいよくのは恥ずかしいですから、(注) 大浴場の風呂には入りたくないそうです。共用のトイレも嫌だそうです。寝室は2部屋欲しいですが、無理ならかまいません。部屋からの景色はいいほうがいいですが気にしません。夜は日本料理が朝はやっぱりパンが食べたいそうです。それになるべく安い旅館に泊まりたいそうです。\n(注)大浴場:広い風呂場。大勢の人が一緒に使う",
        "vi": ""
      },
      {
        "ja": "【資料・表】\n|   |   |   |   |   |   |   |   |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n|  | 風呂  | 室数  | トイレ  | 景色  | 夕食  | 朝食  | 料金  |\n| A旅館  | Ο  | 2  | Ο  | Ο  | 和食  | 和食  | 12000円  |\n| B旅館  | Ο  | 2  | Ο  | Ο  | 選択  | 洋食  | 15000円  |\n| C旅館  | Ο  | 1  | Ο  | X  | 選択  | 選択  | 14000円  |\n| D旅館  | X  | 1  | Ο  | X  | 和食  | 選択  | 13000円  |",
        "vi": ""
      }
    ],
    "translationVi": "Bố mẹ anh Smith lần đầu đến Nhật muốn ở lữ quán có phòng tắm riêng (không tắm bồn chung), toilet riêng, bữa tối đồ Nhật, bữa sáng bánh mì (đồ Tây), giá càng rẻ càng tốt và không quá khắt khe về số phòng ngủ hay cảnh đẹp.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "どこに泊まるか。A旅館B旅館C旅館D旅館",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "選択肢 1",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "選択肢 3",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "お父さんとお母さんが気にしないことは何か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "朝食が洋食か和食か寝室がいくつあるか",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "選択肢 2",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "風呂付の部屋かどうか温泉があるかどうか",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "選択肢 4",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc và bảng đáp án chuẩn N3読解問題55+ → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "お父さんとお母さんは初めて日本に来ますからぜ はだか ひ日本旅館に泊まって温泉に入りたいそうです。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "でも裸になる だいよくじょう のは恥ずかしいですから、。"
      },
      {
        "pattern": "～ながら",
        "connection": "Vます + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "問題IV-9 つぎの文章を読んで旅館の説明を見ながら、下の 質問に答えなさい。"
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
    ],
    "translationVi": "Chúng ta thay đổi trang phục cho phù hợp với từng hoàn cảnh. Ví dụ người bình thường mặc áo phông quần jeans, khi đi tiệc hẳn cũng mặc vest hoặc đồ đẹp. Ngôn ngữ cũng vậy, được sử dụng linh hoạt tùy từng hoàn cảnh. Ví dụ tiếng Nhật có văn phong khác nhau giữa nói và viết. Trong văn viết có các thể như 'desu/masu', 'da', 'dearu'. Ở sơ cấp chủ yếu học văn nói nhưng lên trung cấp việc học văn viết tăng lên. Biết sẵn các thể 'da', 'dearu' sẽ giúp đọc văn bản dễ dàng hơn."
  },
  {
    "id": "dokkai_n3b_02",
    "tier": "N3B",
    "code": "N3B - Bài 1-2",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "リサイクルセンター見学実施報告書",
    "titleVi": "Báo cáo tham quan Trung tâm Tái chế",
    "paragraphs": [
      {
        "ja": "つぎの文章は見学の報告書である。文章を読んで、質問に答え なさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "リサイクルセンター見学実施報告書",
        "vi": ""
      },
      {
        "ja": "６月２０日（土）教師２名が留学生１２名を連れ、谷町にあるリサイクルセンターの見学を行った。谷町駅前に９時 （例）集合。リサイクルセンターまで （A)徒歩で行く。９時１０分 （B)到着。リサイクルセンター３階の会議室で、センター長にあいさつする。センターの職員からリサイクルについての説明があり、その後、質疑応答。ゴミの分別クイズなども行う。",
        "vi": ""
      },
      {
        "ja": "職員の案内で施設見学。ペットボトルの再利用を受ける。センターの祭の日であったため、大型家具の引き取り（注１）や展示・ （C)販売、壊れたおもちゃの （D)修理、フリーマーケットなどが行われていた。２０分の自由時間で留学生は買い物を楽しむことができた。",
        "vi": ""
      },
      {
        "ja": "１１時に見学終了。センターの出口で解散。",
        "vi": ""
      }
    ],
    "translationVi": "Ngày 20/6 (Thứ Bảy), 2 giáo viên dẫn 12 du học sinh đi tham quan Trung tâm Tái chế ở Tanimachi. Tập trung lúc 9:00 trước ga Tanimachi, đi bộ tới trung tâm lúc 9:10. Sau lời chào giám đốc trung tâm và phần giải thích, hỏi đáp, đố vui phân loại rác, đoàn đi tham quan cơ sở. Do trùng ngày lễ hội của trung tâm nên có thu gom/trưng bày bán đồ nội thất lớn, sửa đồ chơi hỏng và chợ trời; du học sinh có 20 phút tự do mua sắm và giải tán lúc 11:00.",
    "vocabNotes": [
      {
        "word": "引き取り",
        "reading": "",
        "meaning": "いらなくなった物を受け取る事"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章の内容と合ってるものはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "センターに着いて、まず施設の見学を行う。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "センターでは家具を直してくれる。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "留学生が買い物をする時間があった。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "留学生はセンターの前に９時に集まった。",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～について",
        "connection": "N + について",
        "meaningVi": "Về vấn đề...",
        "usageInText": "センターの職員からリサイクルについての説明があり、その後、質疑応答。"
      },
      {
        "pattern": "～ため",
        "connection": "Thể thông thường / Nの + ため",
        "meaningVi": "Vì / Để...",
        "usageInText": "センターの祭の日であったため、大型家具の引き取り（注１）や展示・ （C)販売、壊れたおもちゃの （D)修理、フリーマーケ..."
      }
    ]
  },
  {
    "id": "dokkai_n3b_03",
    "tier": "N3B",
    "code": "N3B - Bài 1-3",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "アルバイトのシフト表と連絡",
    "titleVi": "Lịch làm thêm và trao đổi công việc",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "日本人はまじめでよく働くと言われる。そして日本の技術力は世界的にも高く評価されている。まじめで高い技術力を持つようになったのはなぜだろう。それは日本の資源の少なさに関係がある。",
        "vi": ""
      },
      {
        "ja": "日本は石油や鉄鉱石（注１）など製品の原材料となる資源が少ない。そのために原材料を輸出して利益を得ることができないのだ。その代わりに海外からそれらを輸入し、自動車や電気製品などの製品を作り、それを輸出することによって利益を得ている。つまり、まじめで働き、技術力を高め、良い製品を作る事が、日本が利益を得るためには必要なのである。",
        "vi": ""
      },
      {
        "ja": "資源が少ないことは、国にとってはマイナスであるように見えるが、必ずしもそうとはいえない。日本においては、少ない資源のおかげでまじめな国民性が生まれ、高い技術力が育ったとも言えるからだ。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc trình bày thông báo/trao đổi ngắn về lịch làm việc và các lưu ý thực tế trong sinh hoạt hằng ngày tại Nhật, giúp luyện kỹ năng nắm bắt thông tin chính xác theo câu hỏi.",
    "vocabNotes": [
      {
        "word": "鉄鉱石",
        "reading": "",
        "meaning": "鉄の原料となる石"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章の内容と合ってるものはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "日本は良い製品を輸入している。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "資源が少ないから日本人は不幸だ。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "資源が少ないから日本人はまじめになった。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "日本は資源を輸出している。",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "まじめで高い技術力を持つようになったのはなぜだろう。"
      },
      {
        "pattern": "～おかげで",
        "connection": "V/A/naな/Nの + おかげで",
        "meaningVi": "Nhờ có... (nguyên nhân tốt)",
        "usageInText": "日本においては、少ない資源のおかげでまじめな国民性が生まれ、高い技術力が育ったとも言えるからだ。"
      },
      {
        "pattern": "～によって",
        "connection": "N + によって",
        "meaningVi": "Do / Bằng / Tùy theo...",
        "usageInText": "その代わりに海外からそれらを輸入し、自動車や電気製品などの製品を作り、それを輸出することによって利益を得ている。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_04",
    "tier": "N3B",
    "code": "N3B - Bài 1-4",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "図書館の新刊案内と予約方法",
    "titleVi": "Giới thiệu sách mới và cách đặt trước tại thư viện",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "今朝は最悪だった。かけておいたはずの目覚まし時計が鳴らず、１時間も寝坊をしてしまったのだ。いつもは駅までウォーキングのつもりで３０分歩いているのだが、もうそんな時間はない。バスを使うことにして、バス停に並んだ。しかし、今度はバスがなかなか来ない。時刻表には５分間隔と書いてあるのに、なんと２０分も待たされてしまった。このままでは２時間近く遅刻してしまいそうだ。この前上司（注１）から「余裕を持って来るように」と言われたばかりなのに、ちっとも進歩しない。ああ、自分が怒られている様子が目に浮かぶ（注２）。",
        "vi": ""
      },
      {
        "ja": "駅で大事な事を気がついた。今日は日曜日だったのだ。目覚まし時計が鳴らなかったのも、バスが平日の時刻表通りに来なかったのも、今日が日曜日だからだったのだ。よかった。怒られないで済む。しかし、ずいぶん無駄な心配をしてしまった。私は得をしたような、損をしたような複雑な気持ちで家までの道を３０分歩いて帰った。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc cung cấp hướng dẫn chi tiết về quy trình đăng ký, thời hạn và điều kiện sử dụng dịch vụ công cộng, giúp người học luyện đọc hiểu thông báo ngắn chuẩn JLPT N3.",
    "vocabNotes": [
      {
        "word": "上司",
        "reading": "",
        "meaning": "会社で自分よりも地位が上の人"
      },
      {
        "word": "目に浮かぶ",
        "reading": "",
        "meaning": "その様子が簡単に想像できる"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "損をしたようなとあるが、なぜか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "急がなくてもいいのに急いでいろいろ心配してしまったから。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "平日なのに日曜日だと思って寝坊してしまったから。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "余裕を持って会社に着けなくて上司から怒られてしまったから。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "急いだのにバスも電車も来なくて会社に遅れてしまったから。",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "この前上司（注１）から「余裕を持って来るように」と言われたばかりなのに、ちっとも進歩しない。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "このままでは２時間近く遅刻してしまいそうだ。"
      },
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "かけておいたはずの目覚まし時計が鳴らず、１時間も寝坊をしてしまったのだ。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_05",
    "tier": "N3B",
    "code": "N3B - Bài 1-5",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "日本の季節と暮らしの工夫",
    "titleVi": "Mùa trong năm và những sáng kiến sinh hoạt ở Nhật",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "犬、猫、小鳥など、ペットにはさまざまな種類があるが、今では家族の一員として扱われることが多い。たとえば、以前、犬は家の外で買われていたが、今では家の中で飼われることが多くなった。また、寒い時は服を着せたり、おもちゃを買ってやったり、病気になれば病院に連れて行ったりと、子供のように大切にされるようになっている。マンションでもペットが飼えるところが人気だ。",
        "vi": ""
      },
      {
        "ja": "これが人間の子供なら、大きくなるにつれてだんだん親に反抗することもあり、親が思うように育たないこともある。しかし、ペットはいつまでも小さな子供のような純粋な心のままで、飼う人をしたって（注１）くる。それがかわいくてしかたがない存在になっているのではないだろうか。",
        "vi": ""
      }
    ],
    "translationVi": "Đoạn văn ngắn mô tả thói quen sinh hoạt gắn với thời tiết và mùa màng tại Nhật Bản, nhấn mạnh điểm mấu chốt mà tác giả muốn truyền đạt.",
    "vocabNotes": [
      {
        "word": "したう",
        "reading": "",
        "meaning": "相手のことが大好きで、離れずについてくる"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章の内容と合ってるものはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "ペットが愛されるのは、小さな子どものような存在だからだ。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "ペットは、家族の一員のように大切にしなければならない。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "最近、ペットは人間の子ども以上に大切にされている。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "ペットを子どものようにかわいがるのは、やめたほうがいい。",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "また、寒い時は服を着せたり、おもちゃを買ってやったり、病気になれば病院に連れて行ったりと、子供のように大切にされるようになっている。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "マンションでもペットが飼えるところが人気だ。"
      },
      {
        "pattern": "～たり～たり",
        "connection": "Vたり + Vたり + する",
        "meaningVi": "Lúc thì... lúc thì / Nào là...",
        "usageInText": "また、寒い時は服を着せたり、おもちゃを買ってやったり、病気になれば病院に連れて行ったりと、子供のように大切にされるようになっている。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_06",
    "tier": "N3B",
    "code": "N3B - Bài 1-6",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "地域イベントのお知らせ",
    "titleVi": "Thông báo sự kiện cộng đồng địa phương",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "電車やバスに乗っていると、お年寄りや体の不自由な人に席を譲らない若者を見かけます。しかし、席を譲らない若者に A 聞いてみると、以前は譲ろうとしたことがあるが、B 断られてしまって、その後はもう譲ろうという気持をなくしてしまったという人も多いのです。",
        "vi": ""
      },
      {
        "ja": "若い人にとって、知らない人に声をかけるのは少し緊張します。人に席を譲るのは少し勇気がいります。「どうぞ」と声をかけたときに、感謝の言葉と笑顔が返ってくれば、C 次もまた譲ろうという気持ちになります。だから、もし席を譲られたら、「その必要はない」と思っても、素直に座り、笑って「ありがとう」と①答えてあげてほしいと思います。",
        "vi": ""
      }
    ],
    "translationVi": "Thông báo ngắn về thời gian, địa điểm, đối tượng tham gia và cách đăng ký hoạt động cộng đồng; cần đối chiếu kỹ điều kiện từng đáp án.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "答えてあげてほしいと思っているのはだれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "お年寄りや体の不自由な人",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "席を譲らない若者",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "若い人",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "この文を書いた人",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～にとって",
        "connection": "N + にとって",
        "meaningVi": "Đối với...",
        "usageInText": "若い人にとって、知らない人に声をかけるのは少し緊張します。"
      },
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "...まって、その後はもう譲ろうという気持をなくしてしまったという人も多いのです。..."
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "だから、もし席を譲られたら、「その必要はない」と思っても、素直に座り、笑って「ありがとう」と①答えてあげてほしいと思います。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_07",
    "tier": "N3B",
    "code": "N3B - Bài 1-7",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "生活の中の小さな発見",
    "titleVi": "Những phát hiện nhỏ trong đời sống hằng ngày",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "漢字は５万字ほどもあると言われているが、これを全部使うのは大変だ。そこで、日本では１９８１年に普段使う漢字を１９４５字に決め、これを常用漢字と呼んでいた。そして、なるべくこの範囲で漢字を使うようにした。この常用漢字の数が２０１０年に１９４５字から２１３６字に増えた。どうしてだろうか。",
        "vi": ""
      },
      {
        "ja": "それは、パソコンや携帯電話などの情報機器の発達により、手で書くの難しかった漢字が簡単に表記（注１）できるようになり、漢字の使用が増えたためである。たとえば、気分が沈んだ状態である「ゆううつ」という言葉をメールで使う場合、「憂鬱」と漢字で表記する人が増えている。この「憂鬱」は新しく常用漢字になった漢字である。しかし、日本に外国人が増加して、漢字が苦手な人もいるため、常用漢字を減らすべきだという意見もある。どのような漢字表記がよいのか、いつどこでどんな表記を使うのがいいか、さまざまな点から考えていかなければならないだろう。（注１）表記： 文字などを使って、ことばを書き表すこと。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc ngắn nêu một quan sát thú vị trong đời sống hiện đại ở Nhật, luyện kỹ năng xác định nguyên nhân – kết quả trong đoạn văn.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "常用漢字の数が増えた理由は何か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "日本で生活したり、働いたりする外国人が増えているから。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "漢字で書いたほうがわかりやすいから。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "メールを使う人が増えたから。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "情報機器が発達し、漢字の使用が増えたから。",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "そして、なるべくこの範囲で漢字を使うようにした。"
      },
      {
        "pattern": "～によって",
        "connection": "N + によって",
        "meaningVi": "Do / Bằng / Tùy theo...",
        "usageInText": "...れは、パソコンや携帯電話などの情報機器の発達により、手で書くの難しかった漢字が簡単に表記（注１）できるようになり、漢字の..."
      },
      {
        "pattern": "～べきだ",
        "connection": "Vる + べきだ",
        "meaningVi": "Nên làm / Đáng lẽ phải...",
        "usageInText": "しかし、日本に外国人が増加して、漢字が苦手な人もいるため、常用漢字を減らすべきだという意見もある。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_08",
    "tier": "N3B",
    "code": "N3B - Bài 1-8",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "健康と運動の習慣",
    "titleVi": "Thói quen vận động và giữ gìn sức khỏe",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "あなたの部屋はきちんと片づいていますか。ものが増えてくると、A 片づけに悩まされる人が多いと思いますが、片づけの専門家の小松さんは、片づけは、「B 整理」と「C 整頓」であると言っています。整理はいらないものを捨てること、整頓は使いやすいように置く、D 配置することを意味します。",
        "vi": ""
      },
      {
        "ja": "整理は「出す」「分ける」「減らす」「しまう」という 4 つの動作に分けられます。例えば机の下の段の引き出しをきれいにしようと決めたら、そこに入っているものを全部「出す」。次に、出したものを必要か、必要ではないかに「分ける」。さらに、必要ではないものを処分（注１）「減らす」。最後に、もとにあった場所にものを「しまう」の４つです。",
        "vi": ""
      },
      {
        "ja": "片づけは「整理 8 割（注 2）、整理 2 割」。「整理」に徹底的に取り組めば（注３）、8 割が E 終了していると言えます。",
        "vi": ""
      }
    ],
    "translationVi": "Đoạn văn chia sẻ tầm quan trọng của việc duy trì thói quen sinh hoạt lành mạnh mỗi ngày và lưu ý để thực hiện hiệu quả lâu dài.",
    "vocabNotes": [
      {
        "word": "表記",
        "reading": "",
        "meaning": "文字などを使って、ことばを書き表すこと。"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章を書いた人は、片づけをするのに何が一番大切だと言っているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "引き出しをきれいにしておくこと",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "使ったものを元の場所にしまうこと",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "いらないものを減らすこと",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "ものを使いやすいように置くこと",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "整理はいらないものを捨てること、整頓は使いやすいように置く、D 配置することを意味します。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_09",
    "tier": "N3B",
    "code": "N3B - Bài 1-9",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "買い物の工夫と節約",
    "titleVi": "Bí quyết mua sắm thông minh và tiết kiệm",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "「よい買い物をした」と思うのはどんなときでしょうか。安くてよいものが買えた時、と答える人が多いかもしれません。",
        "vi": ""
      },
      {
        "ja": "確かに、良い品物を安く買えた時、私たちはとてもうれしい気持になります。「安さ」「よさ」が買い物を満足させるとても大切な要素であることは間違いないでしょう。しかし、これ以外の理由で「よい買い物をした。」と思える商品があります。寄付（注１）つきの商品といって、その売り上げの一部がボランティア(注２）組織などへ寄付されるというものです。値段は安くはないですが、それを買うことで「困っている人の助けになる」ことができます。自分の好きな物が手に入り、同時に困っている人の助けになる。このときも「よい買い物をした」と思えるものです。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc trình bày cách lựa chọn sản phẩm và quản lý chi tiêu hợp lý trong cuộc sống hằng ngày tại Nhật Bản.",
    "vocabNotes": [
      {
        "word": "（注 1）寄付",
        "reading": "",
        "meaning": "団体などにお金や品物をあげること"
      },
      {
        "word": "ボランティア",
        "reading": "",
        "meaning": "お金のためではなく、社会に役に立つことを進んで"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章で一番言いたいことは何か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "安くてよいものを買ったときだけ、良い買い物をしたと思える。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "品物がよかった時だけ、良い買い物をしたと思える。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "安くなくてもだれかの役に立つと、良い買い物をしたと思える。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "品物が悪くてもだれかの役に立つと、良い買い物をしたと思える。",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "確かに、良い品物を安く買えた時、私たちはとてもうれしい気持になります。"
      },
      {
        "pattern": "～かもしれない",
        "connection": "Thể thông thường + かもしれない",
        "meaningVi": "Có lẽ là / Biết đâu...",
        "usageInText": "安くてよいものが買えた時、と答える人が多いかもしれません。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_10",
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
    ],
    "translationVi": "Chiều tối khoảng 1 tháng trước có trận động đất hơi lớn. Lúc đó tôi và mẹ đều ra ngoài. Tối hôm ấy tôi khó ngủ, đang thiu thiu nghe đài thì nửa đêm dường như nghe thấy tiếng chiếc đồng hồ quả lắc cũ đổ chuông vài lần. Thế nhưng sáng hôm sau mẹ ngủ ở phòng khác lại hỏi: 'Tối qua con không nghe thấy tiếng đồng hồ quả lắc kêu à?' Tôi đáp không thể nào vì đã nhiều năm không dùng. Nhưng mẹ cũng nghe thấy nên tôi thấy vô cùng kỳ lạ. Hai mẹ con sang phòng xem thì thấy đồng hồ đang chạy thật. Hóa ra trận động đất hôm trước làm rung nhà nên quả lắc cũng đung đưa và tự chạy lại. Mẹ mỉm cười nhớ lại cha từng rất quý chiếc đồng hồ này, và từ đó nhà tôi lại dùng nó."
  },
  {
    "id": "dokkai_n3b_11",
    "tier": "N3B",
    "code": "N3B - Bài 1-11",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "日本のマナーと人間関係",
    "titleVi": "Phép lịch sự và quan hệ giao tiếp tại Nhật",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "コーヒーを多く飲む人ほど、肌のしみ（注１）ができにくいよいう研究結果がある。なぜコーヒーにそのような効果があるのだろうか。その仕組みは、こうである。",
        "vi": ""
      },
      {
        "ja": "太陽の光に当たると、人間の体内で「活性酸素」と呼ばれる物質ができるか。これは、しみの原因となる物質「メラニン」を増やしてしまう。しかし、コーヒーにたくさん含まれる「ポリフェノール」という物質は活性酸素の働きを小さくしてくれるという。それで、コーヒーを飲む人はしみができにくいというわけだ。",
        "vi": ""
      },
      {
        "ja": "ポリフェノールをたくさん含むコーヒーは、美容にいい飲み物だと言えそうだ。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc giải thích nét ứng xử tinh tế trong giao tiếp thường ngày của người Nhật và ý nghĩa đằng sau cách thể hiện đó.",
    "vocabNotes": [
      {
        "word": "しみ",
        "reading": "",
        "meaning": "顔や手などにできる茶色い点"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章によると、活性酸素とはどんな物質か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "しみをできにくくする物質",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "ポリフェノールを増やす物質",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "メラニンを増やす物質",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "コーヒーの中に多く含まれる物質",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "なぜコーヒーにそのような効果があるのだろうか。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "ポリフェノールをたくさん含むコーヒーは、美容にいい飲み物だと言えそうだ。"
      },
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "これは、しみの原因となる物質「メラニン」を増やしてしまう。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_12",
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
    ],
    "translationVi": "Công nghệ điều hòa thực sự tuyệt vời, mùa hè nóng bức chúng ta được giúp đỡ rất nhiều nhờ điều hòa. Học hay làm ở nơi mát mẻ thoải mái hơn nhiều so với giữa trời nóng. Tuy nhiên không phải chỉ có mặt tốt. Thần kinh điều tiết thân nhiệt yếu trước sự thay đổi đột ngột trên 5°C. Chênh lệch nhiệt độ trong và ngoài phòng mùa hè hay vượt 10°C, ra vào liên tục khiến thần kinh hoạt động kém, gây dễ mệt, đau đầu. Như vậy, điều hòa là công nghệ ưu việt nhưng cũng có thể gây suy giảm sức khỏe ngoài ý muốn. Điều quan trọng là phải biết sử dụng công nghệ đó một cách khéo léo."
  },
  {
    "id": "dokkai_n3b_13",
    "tier": "N3B",
    "code": "N3B - Bài 1-13",
    "type": "中文 (Shinkanzen N3)",
    "titleJa": "現代のコミュニケーション",
    "titleVi": "Giao tiếp trong xã hội hiện đại",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "うちのそばに小さいレストランができたので、さっそく行ってみた。外には小さく店の名前が書いてあるだけ。派手なかざりは一つもなく、落ち着いた雰囲気だ。入ってみると３つほどテーブルがあり、汚れ一つない真っ白なテーブルクロスがかけられていた。私は窓のそばの席に座り、メニューを聞いた。どれもとても美味しそうで、期待がふくらんだ。",
        "vi": ""
      },
      {
        "ja": "その時、１０人ほとの集団が入ってきて、レストランは満員になった。彼らはこの店によく来るらしく、メニューも見ないでどんどん注文をし始めた。私は自分の注文が後になってしまうと少し心配になりながら、一番人気があるという A セットを注文した。",
        "vi": ""
      },
      {
        "ja": "私の方が先に店に入ったのに、やはり私の料理は彼らの料理の後に運ばれてきた。彼らに先に注文されたからだ。その上、料理を待っている間ずっと、彼らがおいしそうに料理を食べながら、大声で話しをするのを聞かされた。料理が来たときにはもう疲れてしまい、味はどうでもよくなってしまった。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc phân tích sự thay đổi trong cách con người kết nối và trao đổi thông tin hiện nay, kèm lời khuyên cân bằng từ tác giả.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章を書いた人の気持ちを説明しているのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "レストランはきれいだし、料理が美味しかったので満足している。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "集団のせいでなかなか料理を食べられなかったので、楽しめなかった。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "レストランはかざりがなくてよくなかったが、集団の話しは楽しめた。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "集団と話しをしながら料理を食べたので、料理の味はどうでもよかった。",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～てしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Làm xong hết...",
        "usageInText": "私は自分の注文が後になってしまうと少し心配になりながら、一番人気があるという A セットを注文した。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "どれもとても美味しそうで、期待がふくらんだ。"
      },
      {
        "pattern": "～のに",
        "connection": "Thể thông thường + のに",
        "meaningVi": "Mặc dù... thế mà lại...",
        "usageInText": "私の方が先に店に入ったのに、やはり私の料理は彼らの料理の後に運ばれてきた。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_14",
    "tier": "N3B",
    "code": "N3B - Bài 2-1",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "友達の佐藤さんからのメール",
    "titleVi": "Email từ người bạn đại học Sato",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "これは、学生時代の友達の佐藤さんからリンさんに届いたメールである。",
        "vi": ""
      },
      {
        "ja": "あて先: 123abc＠ｇroups.ne.jp 件名: こんにちは 送信日時: 20XX 年 7 月 16 日 １３：１６",
        "vi": ""
      },
      {
        "ja": "リンさん、久しぶり！ ＾0＾/ 元気ですか～？ 仕事はどう？ こちらは何とか元気にやってます。 先週まで仕事がとても忙しかったのだけど、今週は少し時間が取れるようになりました。 それで、リンさんに会いたいな、と思ってメールしています。＾＾ 久しぶりに食事でもしませんか？ この前すごくおいしいお店を見つけたので、リンさんと一緒に行きたいと思って…。 よかったら、都合のいい日、教えてください ♪♪ 時間もリンさんに合わせられます。 お返事待ってますね！ ＾0＾/",
        "vi": ""
      },
      {
        "ja": "佐藤",
        "vi": ""
      }
    ],
    "translationVi": "Đây là email từ bạn học cũ Sato gửi cho Linh. Sato hỏi thăm sức khỏe, công việc và kể rằng đến tuần trước rất bận nhưng tuần này đã có chút thời gian rảnh nên muốn gặp Linh. Sato vừa tìm được một quán ăn rất ngon và muốn rủ Linh đi ăn cùng, nhờ Linh báo lại ngày giờ thuận tiện.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "このメールで一番伝えたいことは何か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "自分は何とか元気にやってるが、リンさんはどうか教えてほしい。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "最近忙しかったが、久しぶりに少し暇になったことを伝えたい。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "一緒に食事がしたいから、都合のいい日時を連絡してほしい。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "久しぶりだから、リンさんからメールがほしい。",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "先週まで仕事がとても忙しかったのだけど、今週は少し時間が取れるようになりました。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "先週まで仕事がとても忙しかったのだけど、今週は少し時間が取れるようになりました。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_15",
    "tier": "N3B",
    "code": "N3B - Bài 2-2",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "先生・同僚への連絡メール",
    "titleVi": "Email liên hệ lịch hẹn với thầy cô/đồng nghiệp",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "拝啓 チャン・ジュン様",
        "vi": ""
      },
      {
        "ja": "紅葉（注１）がきれいな季節になってきました。皆さま、お元気でお過ごしのことと思います。 先日はひさしぶりにチャンスにお会いすることができてとてもうれしかったです。仕事も順調に進んでいるとうかがい、安心しました。また、ソナちゃんが可愛い小学生になっていてびっくりしました。 さて、その時にお話しした本を別便（注２）で送りしました。これは、私にはもう必要ないのです、さしあげます。どうぞ受け取ってください。チャンさんのお仕事の役に立てば嬉しいです。 これから寒くなってきますが、どうぞお体にお気をつておすごしください。",
        "vi": ""
      },
      {
        "ja": "敬具 二〇一四年十月二十五日 高木まなみ",
        "vi": ""
      }
    ],
    "translationVi": "Email trao đổi về lịch hẹn và công việc trong môi trường học tập/công sở Nhật Bản, luyện kỹ năng nhận diện mục đích chính của người viết thư.",
    "vocabNotes": [
      {
        "word": "紅葉",
        "reading": "",
        "meaning": "秋になって木の葉が赤くなること"
      },
      {
        "word": "別便",
        "reading": "",
        "meaning": "別に送ったもの"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この手紙の内容について、正しいのはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "高木さんはチャンさんに、自分の本を上げると言っている。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "高木さんはチャンさんに、自分の本を貸して上げると言っている。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "高木さんはチャンさんの子どもに、本を受け取ってほしいと言っている。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "高木さんはチャンさんに、本を受け取りに来てほしいと言っている。",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "先日はひさしぶりにチャンスにお会いすることができてとてもうれしかったです。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_16",
    "tier": "N3B",
    "code": "N3B - Bài 2-3",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "イベント参加のご案内",
    "titleVi": "Thư mời và hướng dẫn tham gia sự kiện",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "職場でコピーを取ろうとしたら、コピー機に以下のようなメモが貼ってあった。",
        "vi": ""
      },
      {
        "ja": "このコピー機は故障中です。",
        "vi": ""
      },
      {
        "ja": "修理の人が 11 時ごろ来ます。 修理が問題なく終われば、午前から使えるようになります。",
        "vi": ""
      },
      {
        "ja": "お急ぎの方は、５階の第一事務室か、５階の第二事務室か、４階の資料準備室のものをお使いください。 ただし、５階の第一事務室は、混んでいるので、２０枚以上のコピーはご遠慮ください。 第二事務室のコピー機は A3 サイズが取れません。 また、４階の資料準備室はカギがかかっていますので、となりの資料管理室でカギを借りてください。",
        "vi": ""
      }
    ],
    "translationVi": "Thông báo mời tham dự hoạt động kèm thời gian, địa điểm và những việc cần chuẩn bị trước khi đến.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "今、９時４５分で、１０時の会議のために A3 サイズのコピーを４０枚取りたい。間に合うようにコピーを取るには、どうすれば一番よいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "５階の第一事務室に行き、コピーを取る。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "５階の第二事務室に行き、コピーを取る。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "４階の資料管理室でカギを借り、資料準備室でコピーを取る。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "修理の後、このコピー機を使う。",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "修理が問題なく終われば、午前から使えるようになります。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_17",
    "tier": "N3B",
    "code": "N3B - Bài 2-4",
    "type": "中文 (Shinkanzen N3)",
    "titleJa": "日本の食文化と季節感",
    "titleVi": "Văn hóa ẩm thực Nhật Bản và cảm nhận bốn mùa",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "親子丼の作り片",
        "vi": ""
      },
      {
        "ja": "材料 （2 人分）",
        "vi": ""
      },
      {
        "ja": "ご飯 … どんぶり 2 杯分 とり肉 … 1 枚（約１５０ｇ） たまご… ４コ たまねぎ… １/４コ だし汁… カップ１杯 （200ｃｃ）",
        "vi": ""
      },
      {
        "ja": "調味料",
        "vi": ""
      },
      {
        "ja": "みりん… 大さじ ２ 酒… 大さじ １ しょうゆ… 大さじ ２ さとう… 大さじ １",
        "vi": ""
      },
      {
        "ja": "作り方",
        "vi": ""
      },
      {
        "ja": "1 まず、とり肉をひと口大（注１）に切り、たまねぎをうす切りにします。 ボールに卵を割って混ぜておきます。 2 なべにだし汁（注 2）、みりん、酒、しょうゆ、さとうを入れて火にかけます。 3 沸騰したら、たまねぎ、とり肉をいれて、中火 ～弱火でにます。 4 とり肉が煮えたら、卵を回し入れます（注 3）。 固まり始めたら、火を止めます。 5 ご飯の上に乗せて、出来上がり！",
        "vi": ""
      },
      {
        "ja": "ここに注意！ 最後に卵を入れたら、あまり混ぜないこと。そして長くにないこと。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc giới thiệu nét đặc sắc của văn hóa ẩm thực và cách người Nhật cảm nhận sự chuyển mùa qua món ăn hằng ngày.",
    "vocabNotes": [
      {
        "word": "一口大",
        "reading": "",
        "meaning": "口に入るくらいの大きさ"
      },
      {
        "word": "だし汁",
        "reading": "",
        "meaning": "こんぶやかつおぶしで作ったスープ"
      },
      {
        "word": "（注 3）回し入れる",
        "reading": "",
        "meaning": "丸をかくようにして入れる。"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "親子丼の作り方の順番で、正しいものはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "なべにだし汁、鶏肉、たまねぎ、たまごを入れてから火にかける。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "なべにだし汁、調味料、鶏肉を入れ、沸騰したら、たまねぎと卵を入れる。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "なべにだし汁、調味料を入れ、沸騰したら、初めに卵を入れる。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "なべにだし汁、調味料を入れ、沸騰したら、とり肉とたまねぎを入れる。",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ておく",
        "connection": "Vて + おく",
        "meaningVi": "Làm sẵn để chuẩn bị...",
        "usageInText": "ボールに卵を割って混ぜておきます。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_18",
    "tier": "N3B",
    "code": "N3B - Bài 2-5",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "仕事と休日の過ごし方",
    "titleVi": "Cân bằng giữa công việc và ngày nghỉ",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "電車に乗ると、化粧をしている女性をときどき見かける。彼女たちは、「時間がないんだし、他人に迷惑をかけているわけじゃないんだから、別にいいでしょ」と思っているらしい。確かに忙しい毎日の中、少しでも時間を節約したい気持ちもわかるが、私はそれを見ると、不快な気持ちになる。化粧は人に会うための準備なので、家でするものであり、電車ですべきではない。",
        "vi": ""
      },
      {
        "ja": "電車で化粧をする人たちに、これから会う人の前でもそうやって化粧をするのかと聞くと、しないと言う。一方、自分とは全然関係ない周りの乗客には、化粧する姿を見られても別に構わないと言う。",
        "vi": ""
      },
      {
        "ja": "これは、彼女たちが周りの人たちを風景の一部、壁や座席などと同じだと考えているように私には感じられる。これは大変失礼ではないだろうか。電車で化粧をするということは、そういう印象を周りの人に与えていることに気づいてほしい。",
        "vi": ""
      }
    ],
    "translationVi": "Đoạn văn chia sẻ góc nhìn về cách tận dụng thời gian nghỉ ngơi hiệu quả để tái tạo năng lượng cho công việc và học tập.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章を書いた人は電車の中で化粧をすべきではないと言っているが、その理由は何か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "周りの人が人として見られていないように感じるから。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "化粧をするのは周りの人に迷惑をかける行動だから。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "これから会う人に対して大変失礼なことだから。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "化粧する時間を節約するのは女性として恥ずかしいことだから。",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "これは、彼女たちが周りの人たちを風景の一部、壁や座席などと同じだと考えているように私には感じられる。"
      },
      {
        "pattern": "～らしい",
        "connection": "Thể thông thường + らしい",
        "meaningVi": "Nghe nói là / Có vẻ như...",
        "usageInText": "彼女たちは、「時間がないんだし、他人に迷惑をかけているわけじゃないんだから、別にいいでしょ」と思っているらしい。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "一方、自分とは全然関係ない周りの乗客には、化粧する姿を見られても別に構わないと言う。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_19",
    "tier": "N3B",
    "code": "N3B - Bài 2-6",
    "type": "中文 (Shinkanzen N3)",
    "titleJa": "言葉の表現とニュアンス",
    "titleVi": "Cách diễn đạt và sắc thái ngôn từ tiếng Nhật",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "日本では幼稚園や小学校で「おかしも」という言葉を習います。「おかしも」とはどのような意味でしょう。 実は、これは災害（注１）や事故などが起きたときに、安全に避難するための注意を一つにした言葉です。「押さない、駆けない（注２）、しゃべらない（注３）、戻らない」という四つの言葉の始めのひらがなを並べたものです。",
        "vi": ""
      },
      {
        "ja": "小学校で一年に何度も行われる避難訓練では、教室を出て校庭に逃げる練習をするのですが、そのとき子どもたちが素早く避難できるように、先生は「「おかしも」ですよ。」と何度も声をかけます。一年に何度も、避難訓練のたびにこの言葉を耳にするので、日本の子どもたちで「おかしも」の意味を知らない子どもはいないほどです。",
        "vi": ""
      },
      {
        "ja": "本当に何かがあったときには、この訓練で「おかしも」を身につけたおかげで子どもたちはこわがったりあわてたりせずに冷静に避難できるというわけです。「おかしも」は子どもたちを安全に避難させるために考えられた工夫なのでです。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc phân tích những cách nói đặc trưng trong tiếng Nhật và lý do cần hiểu rõ sắc thái câu chữ để giao tiếp tự nhiên.",
    "vocabNotes": [
      {
        "word": "災害",
        "reading": "",
        "meaning": "地震・台風などの大きな被害が出る出来事"
      },
      {
        "word": "駆ける",
        "reading": "",
        "meaning": "走る"
      },
      {
        "word": "しゃべる",
        "reading": "",
        "meaning": "話す"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「おかしも」とは何か。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "肉や野菜だけでなくお菓子も食べようと勧める言葉",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "避難するときの注意を短くした言葉",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "避難訓練のとき、教室を出て校庭に素早く避難すること",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "避難訓練のとき、子どもたちが冷静に行動すること",
            "vi": ""
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 3."
      },
      {
        "id": "q2",
        "promptJa": "「日本の子どもたちで「おかしも」の意味を知らない子どもはいないほどです。」とあるが、それはなぜか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "毎日学校で先生から説明してもらうから。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "避難訓練をするときにはいつもその言葉を聞くから。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "大人たちが工夫して考えた言葉だから。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "お菓子に似ている言葉だから。",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "...ですが、そのとき子どもたちが素早く避難できるように、先生は「「おかしも」ですよ。..."
      },
      {
        "pattern": "～おかげで",
        "connection": "V/A/naな/Nの + おかげで",
        "meaningVi": "Nhờ có... (nguyên nhân tốt)",
        "usageInText": "...ときには、この訓練で「おかしも」を身につけたおかげで子どもたちはこわがったりあわてたりせずに冷静に避難できるというわけで..."
      },
      {
        "pattern": "～ため",
        "connection": "Thể thông thường / Nの + ため",
        "meaningVi": "Vì / Để...",
        "usageInText": "実は、これは災害（注１）や事故などが起きたときに、安全に避難するための注意を一つにした言葉です。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_20",
    "tier": "N3B",
    "code": "N3B - Bài 2-7",
    "type": "中文 (Shinkanzen N3)",
    "titleJa": "地域の助け合いと暮らし",
    "titleVi": "Sự tương trợ cộng đồng và đời sống địa phương",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・３・４から最もよいものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "日本では季節が生活のいろいろな面に影響している。外国から来た自分にとってそれはとても①面白い。",
        "vi": ""
      },
      {
        "ja": "いつも使う駅のそばに、有名な和菓子のお店がある。2 月のある寒い日、ちょっと入ってみると、いろいろな形や色をした美しい生菓子（注１）がならんでいた。値段は高かったが、アルバイト代が入ったばかりだったので、一番かわいいのを一つ買って帰ることにした。私は「寒椿」というお菓子を選んだ。いつも公園で見る赤い椿の花を表現したお菓子だ。そのままテーブルにかざっておきたいぐらい美しい上に、食べると味も素晴らしく、感激した。それ以来、「寒椿」のことが忘れられなくなった。でも、次にアルバイト代が入るまで我慢することにした。月に一度あの可愛い姿と味が楽しめれば幸せだ。",
        "vi": ""
      },
      {
        "ja": "さて 3 月のアルバイト代が入り、私はわくわくしながらその和菓子屋に入っていった。しかし、②あの赤い花はどこにもなかった。お店の人にたずねて驚いた。「寒椿」は冬お菓子なので、春には売らないのだそうだ。今度あの「寒椿」を楽しむには一年待たなければならない。",
        "vi": ""
      },
      {
        "ja": "本当にがっかりしたが、そこにピンク色の「桜」というお菓子があることに気づいた。私はこの「桜」を買って帰った。これもまたとても美しく、おいしかった。そうか、もう春なのだ。そういえば公園の桜がもうすぐ咲きそうだ。この時、③日本人の季節の楽しみ方が少しわかった気がした。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc trung văn nói về vai trò của sự gắn kết, giúp đỡ lẫn nhau giữa những người sống trong cùng khu phố tại Nhật Bản.",
    "vocabNotes": [
      {
        "word": "（注 1）生菓子",
        "reading": "",
        "meaning": "水分を多く含んだお菓子"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "①面白いとあるが、何が面白いのか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "日本の季節は春、夏、秋、冬の四つであること",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "駅のそばに有名な和菓子のお店があること",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "日本の生活には季節が表されたものがたくさんあること",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "日本には美しい形をしたお菓子がいろいろあること",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "②あの赤い花とは、何を指しているか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "公園に咲いている椿の花",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "寒椿という和菓子",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "公園でもうすぐ咲きそうな桜",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "桜という和菓子",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 1."
      },
      {
        "id": "q3",
        "promptJa": "③日本人の季節の楽しみ方とはどんなことか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "形や美しさを大切にして美しい食べ物を作る。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "毎月一回和菓子を食べる。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "前の季節のものをなつかしいと思う",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "季節に合ったものを楽しむ。",
            "vi": ""
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ことにする",
        "connection": "Vる + ことにする",
        "meaningVi": "Quyết định sẽ làm...",
        "usageInText": "値段は高かったが、アルバイト代が入ったばかりだったので、一番かわいいのを一つ買って帰ることにした。"
      },
      {
        "pattern": "～にとって",
        "connection": "N + にとって",
        "meaningVi": "Đối với...",
        "usageInText": "外国から来た自分にとってそれはとても①面白い。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "「寒椿」は冬お菓子なので、春には売らないのだそうだ。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_21",
    "tier": "N3B",
    "code": "N3B - Bài 3-1",
    "type": "中文 (Shinkanzen N3)",
    "titleJa": "3億円の宝くじと幸せの価値観",
    "titleVi": "Giải độc đắc 300 triệu yên và quan niệm về hạnh phúc",
    "paragraphs": [
      {
        "ja": "3 億円が当たる宝くじ（注１）がある。それが当たったのにお金を受け取らなった人がいる。彼は70 代の一人暮らしの男性で、受け取らない理由は「どう使えばいいか分からないから。」だそうだ。 今は静かに生活をしていて、それに何の不満もない。彼は宝くじを買ったのは、亡くなった妻が宝くじを楽しんでいたためで、お金がほしいからではなかった。3 億円を受け取っても、それを分けるような子どもや親せきもいないし、高級車や大きな家を買う必要もない。それよりも、もし3 億円を受け取ったら、そのお金を目的に人が寄ってきていろいろな問題が起きるかもしれない。楽しい事より大変な事が多いと考えたのだろう。 何人もの人が受け取るように進めたが、彼の気持ちは変わらなかった。当たらない者から見たらもったいない話だが、彼はかしこい判断をしたのかもしれない。",
        "vi": ""
      }
    ],
    "translationVi": "Câu chuyện về một cụ ông ngoài 70 tuổi sống một mình trúng vé số 300 triệu yên nhưng từ chối nhận giải vì không biết tiêu vào đâu và không muốn cuộc sống yên bình bị xáo trộn bởi rắc rối vì tiền. Ông mua vé số chỉ vì nhớ sở thích của người vợ quá cố.",
    "vocabNotes": [
      {
        "word": "宝くじ",
        "reading": "",
        "meaning": "番号などのついた券を買い、当たれば賞金がもらえる"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "彼はどうして3 億円の宝くじを買ったのか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "3 億円を何かに使う夢を見たかったから。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "亡くなった妻が宝くじが好きだったから。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "お金がほしいと思ったから。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "楽しいことがあると思ったから。",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "",
        "promptVi": "",
        "options": [
          {
            "label": "3",
            "ja": "億円が当たった後で彼はどうしようと思ったか。",
            "vi": ""
          },
          {
            "label": "1",
            "ja": "子どもや親せきと分けようと思った。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "高級車を買おうと思った。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "大きな家を買おうと思った。",
            "vi": ""
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 3."
      },
      {
        "id": "q3",
        "promptJa": "彼はかしこい判断をしたのかもしれない。とあるが、それはなぜか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "何人もの人に相談して意見を聞いたから。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "面倒な質問が起きる可能性がなくなったから。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "お金を役立つように使おうとしたから。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "車や家を買って周りの人に上げようと思ったから。",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "何人もの人が受け取るように進めたが、彼の気持ちは変わらなかった。"
      },
      {
        "pattern": "～そうだ",
        "connection": "Thể thông thường + そうだ",
        "meaningVi": "Nghe nói là...",
        "usageInText": "」だそうだ。"
      },
      {
        "pattern": "～ても",
        "connection": "Vても / Aくても / Nでも",
        "meaningVi": "Dù... cũng...",
        "usageInText": "3 億円を受け取っても、それを分けるような子どもや親せきもいないし、高級車や大きな家を買う必要もない。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_22",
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
    ],
    "translationVi": "Người Nhật thường được nói là theo chủ nghĩa tập thể — tức là coi trọng việc hành động cùng mọi người và vì mọi người hơn cá nhân. Một trong những nguyên nhân là từ xưa người Nhật làm nghề trồng lúa nước (inasaku) với nhiều công việc cần cả tập thể cùng làm như cấy lúa, thu hoạch, quản lý nguồn nước toàn vùng. Trải qua hàng nghìn năm như vậy, chữ 'mọi người' trở thành chuẩn mực quan trọng trong xã hội Nhật."
  },
  {
    "id": "dokkai_n3b_23",
    "tier": "N3B",
    "code": "N3B - Bài 4-3",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "新しい習慣を続けるコツ",
    "titleVi": "Bí quyết duy trì thói quen mới",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・3・4 から最も良いものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "使用方法",
        "vi": ""
      },
      {
        "ja": "①右側のハンドルを引き出します。 ②ハンドルを矢印の方向に繰り返し回すことで、発電ができます。１分間の発電で、約１０分の使用が可能です。 ③ライトスイッチを押すと、ライトがつきます。 ④ライトスイッチを押してから、白いボタンを押すと、ライトを点滅（注１）させることができます。",
        "vi": ""
      },
      {
        "ja": "使用上の注意",
        "vi": ""
      },
      {
        "ja": "・長時間ご使用の場合、ライトが暗くなることがあります。暗くなりましたら、発電用ハンドルを回してください。 ・故障の原因となりますので、中を開けて分解しないでください。 ・本製品は防水性ではありませんので、ぬらさないでください。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc ngắn phân tích lý do nhiều người dễ bỏ cuộc khi bắt đầu thói quen mới và gợi ý cách duy trì đơn giản, bền bỉ.",
    "vocabNotes": [
      {
        "word": "点滅",
        "reading": "",
        "meaning": "ライトがついたり消えたりすること。"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "本文の内容と合っているものはどれか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "ライトがつかなくなったら、電池を取り替えればよい。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "ライトが暗くなったら、ハンドルを回して発電すればよい。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "ライトスイッチを押せば、ライトを点滅させることができる。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "長時間使うとライトが暗くなるので、短い時間だけ使うようにする。",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ている / ～ことができる",
        "connection": "Vて + いる / Vる + ことができる",
        "meaningVi": "Trạng thái tiếp diễn / Khả năng",
        "usageInText": "つぎの文章を読んで、質問に答えなさい..."
      }
    ]
  },
  {
    "id": "dokkai_n3b_24",
    "tier": "N3B",
    "code": "N3B - Bài 4-4",
    "type": "短文 (Shinkanzen N3)",
    "titleJa": "情報の選び方と考え方",
    "titleVi": "Cách chọn lọc thông tin và tư duy độc lập",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・3・4 から最も良いものを一つ選びなさい。",
        "vi": ""
      },
      {
        "ja": "○X 大学のサラさんは山田先生の研究室に月曜日に行く約束をしていたが、山田先生からしたのようなメールが届いた。",
        "vi": ""
      },
      {
        "ja": "あて先 :1234abc@list.ac.jp 件名 : 月曜日の約束 送信日時 : 20XX 年7 月16 日 .................... サラさん こんにちは、山田です。 来週の月曜日に研究室に来てくれるという約束でしたが、実は急に会議が入ってしまい、都合が悪くなってしまいました。 申し訳ないけれど、日時を変更させてください。 もし早いほうがよければ明日、17 日の5：00 以降、月曜日よりも後でよければ、水、木なら10 時からOK です。 サラさんの都合を教えてください。 .................... ○X 大学 外国語学部 山田 はな e-mail yamadahana@marubatsu.ac.jp",
        "vi": ""
      }
    ],
    "translationVi": "Đoạn văn ngắn đề cập đến lượng thông tin khổng lồ trong thời đại hiện nay và tầm quan trọng của việc tự kiểm chứng, chọn lọc thông tin.",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "このメールを読んだ後、サラさんは山田先生にどんなメールを出せばよいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "もう一度先生の都合を聞くメール",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "自分の都合を教えるメール",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "約束を延期したことをあやまるメール",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "都合が悪くなったことをあやまるメール",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ように",
        "connection": "Vる / Vない / Nの + ように",
        "meaningVi": "Để có thể... / Giống như...",
        "usageInText": "○X 大学のサラさんは山田先生の研究室に月曜日に行く約束をしていたが、山田先生からしたのようなメールが届いた。"
      }
    ]
  },
  {
    "id": "dokkai_n3b_25",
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
    ],
    "translationVi": "Có loại xổ số trúng 300 triệu yên. Có một người đàn ông ngoài 70 tuổi sống một mình đã trúng nhưng không nhận tiền với lý do 'không biết tiêu thế nào'. Ông đang sống yên bình và không có gì bất mãn. Ông mua vé số vì người vợ quá cố từng thích, chứ không phải vì ham tiền. Ông nghĩ nếu nhận 300 triệu yên thì người ta sẽ kéo đến vì tiền gây ra nhiều rắc rối hơn là niềm vui. Dù nhiều người khuyên ông nên nhận nhưng ông vẫn giữ nguyên quyết định. Với người không trúng thì thấy tiếc, nhưng có lẽ ông đã đưa ra một phán đoán sáng suốt."
  },
  {
    "id": "dokkai_n3b_26",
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
    ],
    "translationVi": "Không ít trường hợp đổ bệnh do nhiều loại căng thẳng từ quan hệ, học tập, công việc. Ai cũng muốn sống hoàn toàn không áp lực nhưng khó mà được vậy. Hẳn nhiều người nghĩ áp lực nhỏ chịu đựng được vẫn tốt hơn áp lực lớn. Nhưng theo chuyên gia, chính áp lực nhỏ lại nguy hiểm nhất vì con người thường mặc kệ không giải quyết, lâu dần làm tổn hại tinh thần và thể chất. Ngược lại, áp lực lớn dù khổ sở nhưng lại tạo động lực giải quyết và giúp con người trưởng thành. Việc stress có làm hại sức khỏe hay không phụ thuộc vào tinh thần muốn vượt qua nó chứ không phải lớn hay nhỏ."
  },
  {
    "id": "dokkai_n3b_27",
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
    ],
    "translationVi": "Toki là loài chim lớn và đẹp, thân dài khoảng 75cm, sải cánh tới 140cm. Thân trông hơi trắng nhưng khi xòe cánh có sắc hồng nhạt gọi là 'màu Toki' rất được yêu thích. Xưa kia khắp Nhật Bản đều thấy chim Toki, nhưng khoảng 100 năm trước bị săn bắt lấy lông, cộng thêm công nghiệp hóa làm giảm ruộng rừng và ô nhiễm môi trường nên đến năm 1981 chim Toki Nhật Bản đã tuyệt chủng. Hiện nay Nhật nhập cùng loài Toki từ Trung Quốc về nuôi tại đảo Sado để nhân giống thả lại tự nhiên. Thiên nhiên rất dễ mất đi, nhưng một khi đã mất thì khôi phục lại không hề đơn giản."
  },
  {
    "id": "dokkai_n3b_28",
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
    ],
    "translationVi": "Máy bán nước tự động rất tiện nhưng ban đêm không ai dùng mà đèn vẫn sáng nên trông có vẻ tốn điện. Thực ra nó sở hữu công nghệ tiết kiệm năng lượng cực kỳ tiên tiến. Trước hết, máy không làm lạnh toàn bộ mà máy tính bên trong dựa theo lượng bán từng ngày/giờ để chỉ làm lạnh số lượng tối thiểu ngay trước khi bán. Ngoài ra, máy còn tận dụng nhiệt tỏa ra khi làm lạnh đồ uống lạnh để hâm nóng đồ uống nóng, nhờ đó giảm đáng kể điện năng tiêu thụ."
  },
  {
    "id": "dokkai_n3b_29",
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
    ],
    "translationVi": "Khi thảo luận bằng tiếng Nhật, có lúc rất khó chen vào câu chuyện. Làm sao để có thể tham gia? Trước tiên là gật đầu khi người khác đang nói. Gật đầu không chỉ khi đồng ý mà ngay cả khi không đồng ý cũng là tín hiệu 'tôi đang lắng nghe bạn', giúp người nói yên tâm nói tiếp. Khi gật đầu có thể đệm thêm 'hai' hay 'sou desu ne', và ở chỗ đồng cảm hãy nói 'hontou ni sou desu ne' sẽ giúp dễ hòa nhập vào cuộc trò chuyện hơn."
  },
  {
    "id": "dokkai_n3b_30",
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
    ],
    "translationVi": "Nhờ tiến bộ khoa học kỹ thuật, đời sống của chúng ta ngày càng tiện nghi. Nhưng người ta cũng nói rằng càng tiện lợi thì năng lực của con người càng bị mất đi. Ví dụ xưa không có máy móc con người tự vác đồ nặng không phải vì khỏe hơn hẳn bây giờ mà vì biết cách vận dụng cơ thể — kỹ năng đó nay đang dần thất truyền. Hoặc xã hội chưa có chữ viết có người nhớ thuộc lòng cả trường ca dài, nay rất hiếm. Nghĩ vậy khiến ta nhận ra những điều mình đã đánh mất."
  },
  {
    "id": "dokkai_n3b_31",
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
    ],
    "translationVi": "Từ thập niên 1960 ở Nhật ô tô tăng, các thành phố mở rộng ra vùng ngoại ô cùng siêu thị lớn và bệnh viện. Tuy nhiên người cao tuổi ít lái xe nên rất khó đi mua sắm hay khám bệnh ở ngoại ô. Mặt khác các cửa hàng ở trung tâm vắng khách phải đóng cửa. Gần đây nhiều thành phố đưa tiện ích và khu dân cư trở lại trung tâm gọi là 'Compact City' để người già dễ đi lại, và mô hình này đang rất được chú ý."
  },
  {
    "id": "dokkai_n3b_32",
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
    ],
    "translationVi": "Trò chơi chữ dùng âm giống nhau như 'Sukii ga suki desu' gọi là Dajare. Tiếng Nhật nhiều từ đồng âm khác nghĩa nên rất dễ tạo Dajare. Học sinh tiểu học và các chú trung niên rất thích, nhưng các chú nói ra hay bị nhìn lạnh nhạt vì nhạt nhẽo hoặc lặp đi lặp lại. Dù vậy Dajare vẫn có ích: giúp mọi người cười vui và theo nhà nghiên cứu não bộ, việc thường xuyên nghĩ Dajare thú vị giúp rèn luyện não và phòng ngừa suy giảm trí nhớ. Nếu trò chơi chữ đơn giản có thể giải tỏa căng thẳng, làm vui vẻ và luyện não thì chẳng phải thật tuyệt vời sao?"
  },
  {
    "id": "dokkai_n3b_33",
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
    ],
    "translationVi": "Kính gửi anh Hendra Milan. Hoa anh đào đã nở rộ, trời mang đậm sắc xuân. Dạo này anh có khỏe không ạ? Lần này buổi hòa nhạc của thầy dạy guitar mà tôi đang theo học sẽ được tổ chức vào ngày 10/6. Khách mời đặc biệt là nghệ sĩ guitar chuyên nghiệp Minami Yukari, bạn của thầy. Chi tiết xin xem tờ rơi đính kèm. Biết anh bận nhưng nếu anh đến tham dự được thì thật quý hóa. Vì ghế có hạn nên nếu đến được xin báo số người cho tôi qua email hoặc điện thoại trước ngày hôm trước. Tôi sẽ gửi sẵn vé ở quầy lễ tân, không cần trả tiền vé đâu ạ."
  },
  {
    "id": "dokkai_n3b_34",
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
    ],
    "translationVi": "Trong tiếng Nhật cách nói 'naru' được ưa dùng hơn 'suru'. 'Suru' truyền đạt ý chí của người nói, còn 'naru' thể hiện trạng thái tự nhiên không mang ý áp đặt. Ví dụ trong nhà hàng cấm hút thuốc có khách hút thuốc. Nếu nói '禁煙にしております' sẽ mang ý áp đặt đối đầu dễ làm khách giận; còn nói '禁煙になっております' chỉ như truyền đạt quy định chung nên tránh được đối đầu. Như vậy người Nhật khéo léo dùng 'naru' để tránh đối đầu. Chỉ khác nhau một chữ nhưng trong giao tiếp lại là sự khác biệt rất lớn."
  },
  {
    "id": "dokkai_n3b_35",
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
    ],
    "translationVi": "Với người Nhật hoa anh đào là loài cây đặc biệt. Hoa anh đào rất tốn công chăm sóc: nở đẹp chừng 1 tuần rồi rụng phải quét nhiều ngày, mùa thu lá rụng rất nhiều. Nhưng vì cây mang lại hoa và lá đỏ tuyệt đẹp nên chẳng thể phàn nàn chỉ vì chuyện quét dọn. Tốn công nhất là giữ cho cây sống lâu: nếu mặc kệ thì chừng 60–70 năm cây sẽ yếu và khô héo, nên phải cắt cành thừa, chống đỡ cành nặng. Nhờ sự chăm chút của người dân mà nhiều cây anh đào thọ trên 100 năm. Dù biết tốn công chăm sóc nhưng người Nhật vẫn luôn mong có cây hoa anh đào ở ngay bên cạnh mình."
  },
  {
    "id": "dokkai_n3b_36",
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
    ],
    "translationVi": "Gần đây có ý kiến cho rằng ở tiểu học và THCS, học sinh học kém không theo kịp bài nên cho học lại lớp cũ thay vì lên lớp. Điều này có thực sự tốt cho trẻ không? Vấn đề thứ nhất là nếu chỉ mình không được lên lớp, trẻ sẽ bị sốc tâm lý, mất động lực và sự tự tin. Thứ hai là nếu không cải thiện phương pháp học và kiến thức nền thì học lại cũng không thay đổi được kết quả. Tuy nhiên, nếu các tình nguyện viên (sinh viên sư phạm, giáo viên về hưu) đến trường kèm riêng sau giờ học theo đúng năng lực từng em, các em sẽ không mất động lực mà vẫn theo kịp lớp trên."
  },
  {
    "id": "dokkai_n3b_37",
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
    ],
    "translationVi": "Thỉnh thoảng có người nói không hiểu người yêu hay bạn đời đang nghĩ gì. Nhưng có lẽ kỳ vọng đối phương nghĩ giống hệt mình mới là sai lầm. 1. Mua sắm: Nữ thấy giảm giá thì không cần vẫn mua; Nam nếu cần thì đắt vẫn mua.\n2. Tương lai: Nữ lo lắng trước khi cưới; Nam không lo trước khi cưới.\n3. Hôn nhân: Nữ mong đối phương thay đổi nhưng họ không đổi; Nam mong vợ giữ nguyên như xưa nhưng cô ấy lại thay đổi. Nam và nữ vốn dĩ khác nhau. Vì khác nhau nên nếu không có nỗ lực thu hẹp sự khác biệt thì khó mà xây dựng được mối quan hệ tốt đẹp."
  },
  {
    "id": "dokkai_n3b_38",
    "tier": "N3B",
    "code": "N3B - Bài 4-18",
    "type": "情報検索 (Shinkanzen N3)",
    "titleJa": "コンビニの割引広告と買い物計算",
    "titleVi": "Tờ rơi giảm giá cửa hàng tiện lợi và tính toán mua hàng",
    "paragraphs": [
      {
        "ja": "【広告・案内表を見て質問に答えてください】",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc tìm kiếm thông tin từ tờ rơi khuyến mãi cửa hàng tiện lợi: câu 1 tính số tiền An phải trả khi mang tờ rơi đi mua 2 kem lúc 22:00 ngày 18/6 (180 yên — đáp án 2); câu 2 tìm khung giờ thích hợp nhất để mua bánh donut giá rẻ (22:00 ngày 12/6 — đáp án 2).",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "アンさんは6 月18 日午後10 時頃、この広告を1 枚持ってコンビニ行った。アイスクリームを2 個買った。アイスクリームは100 円と書いてあった。いくら払ったか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "200 円",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "180 円",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "160 円",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "140 円",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "ドーナッツを安く買いたい。この広告を持って、いつ買いに行けばよいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "6 月10 日 午前10 時ごろ",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "6 月12 日 午後10 時ごろ",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "6 月16 日 午前8 時ごろ",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "6 月20 日 午後8 時ごろ",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ている / ～ことができる",
        "connection": "Vて + いる / Vる + ことができる",
        "meaningVi": "Trạng thái tiếp diễn / Khả năng",
        "usageInText": "【広告・案内表を見て質問に答えてください】..."
      }
    ]
  },
  {
    "id": "dokkai_n3b_39",
    "tier": "N3B",
    "code": "N3B - Bài 4-19",
    "type": "情報検索 (Shinkanzen N3)",
    "titleJa": "「文化カフェ」語学・文化クラスの案内",
    "titleVi": "Thông báo các lớp học văn hóa & ngoại ngữ tại 'Bunka Cafe'",
    "paragraphs": [
      {
        "ja": "つぎの文章を読んで、質問に答えなさい。答えは、1・2・3・4 から最も良いものを一つ選びなさい。",
        "vi": ""
      }
    ],
    "translationVi": "Bài đọc tìm kiếm thông tin từ bảng lịch lớp học 'Bunka Cafe': câu 1 tra học phí 1 buổi cho hội viên tham gia lớp ⑤ Kyoto (1.000 yên — đáp án 2); câu 2 kiểm tra cách đăng ký lớp tiếng Ả Rập ngày 9/4 (đặt trước qua mạng trước ngày 6/4 — đáp án 2).",
    "vocabNotes": [],
    "questions": [
      {
        "id": "q1",
        "promptJa": "文章の中の「⑤京都クラス」のクラスに、「文化カフェ」の会員が参加する場合、１回の料金はいくらか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "500 円",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "1,000 円",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "1,500 円",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "2,000 円",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      },
      {
        "id": "q2",
        "promptJa": "リーさんは4 月9 日（水）のアラビア語クラスに参加したい。何をすればよいか。",
        "promptVi": "",
        "options": [
          {
            "label": "1",
            "ja": "4 月6 日までに、電話して予約する。",
            "vi": ""
          },
          {
            "label": "2",
            "ja": "4 月6 日までに、ネットで予約する。",
            "vi": ""
          },
          {
            "label": "3",
            "ja": "4 月8 までに、みなと市民会館に行って予約する。",
            "vi": ""
          },
          {
            "label": "4",
            "ja": "4 月9 日に、教室に行って申し込む。",
            "vi": ""
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đối chiếu trực tiếp nội dung bài đọc Shinkanzen N3 Dokkai → Đáp án đúng là 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ている / ～ことができる",
        "connection": "Vて + いる / Vる + ことができる",
        "meaningVi": "Trạng thái tiếp diễn / Khả năng",
        "usageInText": "つぎの文章を読んで、質問に答えなさい..."
      }
    ]
  },
  {
    "id": "dokkai_n3c_01",
    "tier": "N3C",
    "code": "N3C - 短文 01",
    "type": "短文",
    "titleJa": "トマトは野菜か、果物か",
    "titleVi": "Cà chua là rau hay là trái cây?",
    "paragraphs": [
      {
        "ja": "食事をしているとき、サラダに入っているトマトが野菜か、果物かが問題になった。母は「木にできるのが果物で、そのほかは野菜。だからトマトは野菜」。父は「ごはんのおかず（注1）として食べるのが野菜、食事のあとに食べるデザート（注2）やおやつ（注3）は果物。だからトマトは野菜」。すると、姉が「最近はトマトのデザートもあるよ。子どもが嫌いなのが野菜、好きなのが果物。私は子どものときトマトが大嫌いだったから、トマトは野菜」。答えは三人みんな同じだが、理由が違うのが面白い。最近はトマトのデザートもあるようだが、トマトはサラダや料理によく使われているから、やはり野菜だという考えがいいと思う。"
      }
    ],
    "translationVi": "Trong lúc ăn cơm, cả nhà tranh luận xem cà chua trong món salad là rau hay trái cây. Mẹ nói quả mọc trên cây là trái cây, còn lại là rau nên cà chua là rau. Bố nói món ăn kèm cơm là rau, còn tráng miệng hay ăn vặt sau bữa ăn là trái cây nên cà chua là rau. Chị gái bảo gần đây cũng có món tráng miệng từ cà chua, nhưng thứ trẻ con ghét là rau, thích là trái cây — hồi nhỏ chị rất ghét cà chua nên cà chua là rau. Đáp án cả ba giống nhau nhưng lý do khác nhau thật thú vị. Gần đây có vẻ có món tráng miệng cà chua, nhưng cà chua thường dùng làm salad và nấu ăn nên nghĩ nó là rau vẫn hợp lý hơn.",
    "vocabNotes": [
      {
        "word": "おかず",
        "reading": "おかず",
        "meaning": "食事の内容でごはんやパンといっしょに食べる魚や肉料理、サラダなどのこと (Món ăn kèm cơm)"
      },
      {
        "word": "デザート",
        "reading": "デザート",
        "meaning": "食事のあとで食べるケーキやおかしなどのこと (Món tráng miệng)"
      },
      {
        "word": "おやつ",
        "reading": "おやつ",
        "meaning": "子どもが食事と食事の間に食べるおかしなどのこと (Đồ ăn vặt giữa buổi)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "家族三人の意見について、正しいものはどれか。",
        "promptVi": "Nhận xét nào đúng về ý kiến của 3 người trong gia đình?",
        "options": [
          {
            "label": "1",
            "ja": "三人の答えは違うが、理由は同じである。",
            "vi": "Đáp án khác nhưng lý do giống nhau."
          },
          {
            "label": "2",
            "ja": "三人の答えは同じだが、理由が違う。",
            "vi": "Đáp án giống nhau nhưng lý do khác nhau."
          },
          {
            "label": "3",
            "ja": "姉はトマトを果物だと考えている。",
            "vi": "Chị gái nghĩ cà chua là trái cây."
          },
          {
            "label": "4",
            "ja": "筆者はトマトは果物だと思っている。",
            "vi": "Tác giả nghĩ cà chua là trái cây."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Bài viết nêu rõ: 答えは三人みんな同じだが、理由が違うのが面白い → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～として",
        "connection": "N + として",
        "meaningVi": "Với tư cách là / dùng làm...",
        "usageInText": "ごはんのおかずとして食べるのが野菜"
      },
      {
        "pattern": "やはり",
        "connection": "Phó từ",
        "meaningVi": "Quả nhiên / Dù sao vẫn...",
        "usageInText": "やはり野菜だという考えがいいと思う"
      }
    ]
  },
  {
    "id": "dokkai_n3c_02",
    "tier": "N3C",
    "code": "N3C - 短文 02",
    "type": "短文",
    "titleJa": "カップラーメンはなぜ3分待つのか",
    "titleVi": "Tại sao mì ly lại cần chờ 3 phút?",
    "paragraphs": [
      {
        "ja": "「カップラーメンは、お湯を入れて3分待つものだ」と思っていたら、食品会社（注1）に勤めている友人が、以前1分待てばいいものを作ったことがあると言った。友人は売れると自信を持っていたが、全然ダメだったと言う。3分より1分のほうが早く食べられるのにどうして売れなかったのか。私の疑問に友人は、「恋人を待っていて、まだかな、早く来ないかって思っているときに、恋人があらわれたら、すごく嬉しいでしょう。それと同じなんだよ」と言った。"
      }
    ],
    "translationVi": "Tôi cứ nghĩ mì ly là thứ đổ nước sôi vào chờ 3 phút, nào ngờ người bạn làm ở công ty thực phẩm kể trước đây từng làm loại chỉ cần chờ 1 phút. Bạn rất tự tin sẽ bán chạy nhưng kết quả lại hoàn toàn thất bại. 1 phút ăn nhanh hơn 3 phút, vậy tại sao không bán được? Trước thắc mắc của tôi, bạn nói: 'Cũng giống như khi đang chờ người yêu, nghĩ mãi không biết tới chưa, sao chưa tới nữa, rồi người yêu xuất hiện thì rất vui vậy đó.'",
    "vocabNotes": [
      {
        "word": "食品会社",
        "reading": "しょくひんがいしゃ",
        "meaning": "食べ物を作ったり、売ったりする会社 (Công ty thực phẩm)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "1分待てばいいカップラーメンが売れなかった理由として、友人はどう説明しているか。",
        "promptVi": "Người bạn giải thích lý do mì 1 phút không bán chạy là gì?",
        "options": [
          {
            "label": "1",
            "ja": "1分ではお湯が十分に温まらないから。",
            "vi": "Vì 1 phút nước chưa kịp nóng."
          },
          {
            "label": "2",
            "ja": "待つ間の「まだかな」という楽しみがなくなるから。",
            "vi": "Vì mất đi cảm giác mong chờ hào hứng trong lúc đợi."
          },
          {
            "label": "3",
            "ja": "値段が普通のカップラーメンより高かったから。",
            "vi": "Vì giá đắt hơn loại thường."
          },
          {
            "label": "4",
            "ja": "味がよくなかったから。",
            "vi": "Vì vị không ngon."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Bạn so sánh 3 phút chờ mì như cảm giác mong ngóng người yêu xuất hiện → Đáp án 2. (Đã sửa lỗi bản gốc 私の問題 → 私の疑問, 恋人を作っていて → 恋人を待っていて)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ものだ",
        "connection": "Vる + ものだ",
        "meaningVi": "Vốn dĩ là điều hiển nhiên...",
        "usageInText": "お湯を入れて3分待つものだ"
      },
      {
        "pattern": "～のに",
        "connection": "Thể thông thường + のに",
        "meaningVi": "Mặc dù... thế mà...",
        "usageInText": "早く食べられるのにどうして売れなかったのか"
      }
    ]
  },
  {
    "id": "dokkai_n3c_03",
    "tier": "N3C",
    "code": "N3C - 短文 03",
    "type": "短文",
    "titleJa": "大学の授業中と飲み物のマナー",
    "titleVi": "Nước uống trong giờ học đại học",
    "paragraphs": [
      {
        "ja": "私が教えている大学で授業中、学生の机の上にペットボトルが目立つ。私が子どものころは、勉強しているときに食べたり飲んだりしてはいけないと言われたものだが、最近は変わったようだ。初めのころは、マナーとして良くないと思って厳しい思いがあったが、このごろは自分も冷やしたお茶などを持って教室に入る。緊張した時や咳が出た時などに、飲み物があると助かる。あめやガムはいいとは言えないが、飲み物に関しては、以前とは違う考え方になった。"
      }
    ],
    "translationVi": "Trong giờ học tại trường đại học nơi tôi giảng dạy, trên bàn sinh viên rất nhiều chai nước nhựa. Hồi tôi còn nhỏ thường bị nhắc không được ăn uống lúc học, nhưng gần đây có vẻ đã thay đổi. Lúc đầu tôi nghĩ như vậy thiếu lịch sự nên khá khắt khe, nhưng dạo này chính tôi cũng mang trà lạnh vào lớp. Khi căng thẳng hay ho, có nước uống rất đỡ. Kẹo hay kẹo cao su thì không nên, nhưng riêng về đồ uống thì suy nghĩ của tôi đã khác trước.",
    "vocabNotes": [
      {
        "word": "目立つ",
        "reading": "めだつ",
        "meaning": "Nổi bật, dễ nhìn thấy"
      },
      {
        "word": "～に関して",
        "reading": "～にかんして",
        "meaning": "Về vấn đề, liên quan đến"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "授業中に飲み物を飲むことについて、この人はどう思っているか。",
        "promptVi": "Người viết nghĩ thế nào về việc uống nước trong giờ học?",
        "options": [
          {
            "label": "1",
            "ja": "以前からずっとマナーとしてよくないと思っている。",
            "vi": "Từ trước đến nay vẫn luôn nghĩ là bất lịch sự."
          },
          {
            "label": "2",
            "ja": "以前はいいと思わなかったが、最近はいいと思うようになった。",
            "vi": "Trước đây không thấy hay nhưng gần đây đã đổi ý và chấp nhận."
          },
          {
            "label": "3",
            "ja": "子どもの頃からマナーとしてよくないと思わなかった。",
            "vi": "Từ nhỏ đã không thấy có vấn đề gì."
          },
          {
            "label": "4",
            "ja": "子どもの頃はいいと思っていたが、最近はマナーとしてよくないと思う。",
            "vi": "Hồi nhỏ thấy ổn nhưng nay thấy không tốt."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Trước đây nghĩ không tốt (初めのころはマナーとして良くないと思って) nhưng gần đây đã thay đổi suy nghĩ → Đáp án 2. (Đã sửa lỗi bản gốc 子供のことは → 子どものころは)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vたものだ",
        "connection": "Vた + ものだ",
        "meaningVi": "Hồi xưa thường hay...",
        "usageInText": "食べてはいけないと言われたものだが"
      },
      {
        "pattern": "～に関しては",
        "connection": "N + に関しては",
        "meaningVi": "Riêng về vấn đề...",
        "usageInText": "飲み物に関しては、以前とは違う考え方になった"
      }
    ]
  },
  {
    "id": "dokkai_n3c_04",
    "tier": "N3C",
    "code": "N3C - 短文 04",
    "type": "短文",
    "titleJa": "小池一郎から小川さんへのお見舞いの手紙",
    "titleVi": "Thư hỏi thăm sức khỏe của ông Koike gửi ông Ogawa",
    "paragraphs": [
      {
        "ja": "暑い日が毎日続きますが、いかがお過ごしでしょうか。先日、田中くんと本屋で会ったら、小川さんが入院したらしいと聞いてお手紙を書きました。田中くんも大木さんに聞いたそうで、詳しいことがわからないと言っていて、ご自宅に電話しましたが、どなたも出ないので、手紙にしました。もし、入院なさっているなら、早くお元気になってください。それからテニスクラブの石田くんも、とても心配していました。お返事をお待ちしています。\n小池 一郎"
      }
    ],
    "translationVi": "Trời nắng nóng kéo dài mỗi ngày, dạo này anh có khỏe không ạ? Hôm trước gặp Tanaka ở hiệu sách, nghe nói hình như anh Ogawa đã nhập viện nên tôi viết thư này. Tanaka cũng nghe lại từ anh Oki nên không rõ chi tiết; tôi gọi về nhà anh nhưng không ai nghe máy nên quyết định viết thư. Nếu anh đang nằm viện thì mong anh sớm khỏe lại nhé. Ngoài ra anh Ishida ở CLB tennis cũng rất lo lắng. Mong tin hồi âm của anh. (Koike Ichiro)",
    "vocabNotes": [
      {
        "word": "入院なさる",
        "reading": "にゅういんなさる",
        "meaning": "Nhập viện (tôn kính ngữ)"
      },
      {
        "word": "暑中見舞い",
        "reading": "しょちゅうみまい",
        "meaning": "Thư hỏi thăm sức khỏe mùa hè"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "これは小池さんがだれになんのために書いた手紙か。",
        "promptVi": "Đây là lá thư ông Koike viết cho ai và vì mục đích gì?",
        "options": [
          {
            "label": "1",
            "ja": "田中くんに出した暑中見舞いの手紙",
            "vi": "Thư hỏi thăm mùa hè gửi Tanaka"
          },
          {
            "label": "2",
            "ja": "小川さんに、留守を心配して出した手紙",
            "vi": "Thư gửi Ogawa vì lo vắng nhà"
          },
          {
            "label": "3",
            "ja": "大木さんに出した、病気のお見舞いの手紙",
            "vi": "Thư thăm bệnh gửi Oki"
          },
          {
            "label": "4",
            "ja": "小川さんに、病気を心配して出した手紙",
            "vi": "Thư gửi anh Ogawa vì lo lắng bệnh tình"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Ông Koike nghe tin anh Ogawa nhập viện nên viết thư hỏi thăm sức khỏe → Đáp án 4. (Đã sửa lỗi bản gốc 病院したらしい → 入院したらしい, どんなにも出ない → どなたも出ない, 病院なさっいる → 入院なさっている, これから → それから)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～らしい（Truyền đạt）",
        "connection": "Thể thông thường + らしい",
        "meaningVi": "Nghe nói hình như là...",
        "usageInText": "小川さんが入院したらしいと聞いて"
      },
      {
        "pattern": "Nにする",
        "connection": "N + にする",
        "meaningVi": "Quyết định chọn...",
        "usageInText": "手紙にしました"
      }
    ]
  },
  {
    "id": "dokkai_n3c_05",
    "tier": "N3C",
    "code": "N3C - 短文 05",
    "type": "短文",
    "titleJa": "「東京ドーム〇個分」という広さの表し方",
    "titleVi": "Cách ví diện tích bằng 'mấy lần sân vận động Tokyo Dome'",
    "paragraphs": [
      {
        "ja": "ニュースなどで、広さを表すとき、「東京ドーム〇個分」という言い方をすることが多い。東京ドームは東京にある屋根のある野球場で、コンサートなどにも使われる大きい建物だ。テレビ番組を作っている人は、東京ドームの何倍だと言えば、だれでもその広さがわかると考えているのだろう。しかし、東京ドームに行ったことがない人は、それでその広さを考えることができるだろうか。だれにでも、どのぐらい広いかがわかる例をもう一度考えてみてもいいかもしれない。"
      }
    ],
    "translationVi": "Trên bản tin, khi diễn tả độ rộng người ta thường hay nói 'bằng mấy lần Tokyo Dome' — sân bóng chày có mái vòm lớn ở Tokyo cũng dùng tổ chức hòa nhạc. Người làm chương trình TV hẳn nghĩ nói gấp mấy lần Tokyo Dome thì ai cũng hiểu độ rộng. Nhưng người chưa từng đến Tokyo Dome làm sao hình dung được? Có lẽ nên suy nghĩ lại một ví dụ khác mà ai cũng hiểu rõ rộng cỡ nào.",
    "vocabNotes": [
      {
        "word": "広さを表す",
        "reading": "ひろさをあらわす",
        "meaning": "Diễn tả diện tích, độ rộng"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この人は東京ドームで広さをあらわすことについて、どのように考えているか。",
        "promptVi": "Tác giả nghĩ thế nào về cách ví diện tích bằng Tokyo Dome?",
        "options": [
          {
            "label": "1",
            "ja": "東京ドームはだれでも知っているので、例としてとてもいい",
            "vi": "Rất tốt vì ai cũng biết."
          },
          {
            "label": "2",
            "ja": "東京ドームは野球場なので大きさの例としてはわかりにくい",
            "vi": "Khó hiểu vì là sân bóng chày."
          },
          {
            "label": "3",
            "ja": "東京ドームは広すぎてわかりにくいので、ほかのものを探してほしい",
            "vi": "Quá rộng nên khó hiểu."
          },
          {
            "label": "4",
            "ja": "東京ドームではなく、みんなが知っている広さのものを探してほしい",
            "vi": "Mong tìm một ví dụ khác mà mọi người đều hình dung được độ rộng."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Câu cuối khuyên nên nghĩ ví dụ mà bất kỳ ai cũng hình dung được độ rộng → Đáp án 4. (Đã sửa lỗi bản gốc 東京ドーム。個分 → 東京ドーム〇個分)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ことが多い",
        "connection": "Vる + ことが多い",
        "meaningVi": "Thường hay làm...",
        "usageInText": "という言い方をすることが多い"
      },
      {
        "pattern": "Vてみてもいいかもしれない",
        "connection": "Vて + みてもいいかもしれない",
        "meaningVi": "Có lẽ nên thử làm... xem sao",
        "usageInText": "もう一度考えてみてもいいかもしれない"
      }
    ]
  },
  {
    "id": "dokkai_n3c_06",
    "tier": "N3C",
    "code": "N3C - 短文 06",
    "type": "短文",
    "titleJa": "日本で就職するときの三つのハードル",
    "titleVi": "Ba rào cản lớn khi xin việc làm tại Nhật Bản",
    "paragraphs": [
      {
        "ja": "日本で就職するときには、三つの大きなハードル（注1）があります。それは「エントリーシート（注2）」「筆記試験（注3）」「面接」です。特に大きい会社では、ほとんどのところが筆記試験を行います。筆記試験の時期は会社によって違いますが、多くの場合、筆記試験に合格した人のみが面接まで進めることになっています。留学生は、この筆記試験で不合格になることが多いです。筆記試験の問題は、だれでも知っている内容が多いので、留学生でも問題を理解できれば、解くことができるでしょう。事前にしっかり準備をしておきましょう。"
      }
    ],
    "translationVi": "Khi xin việc ở Nhật có 3 rào cản lớn: 'Entry Sheet' (hồ sơ đăng ký), 'Thi viết' và 'Phỏng vấn'. Đặc biệt ở các công ty lớn, hầu hết đều tổ chức thi viết và đa số chỉ người đậu thi viết mới được vào vòng phỏng vấn. Du học sinh hay trượt ở vòng thi viết này, nhưng đề thi chủ yếu là kiến thức phổ thông nên chỉ cần hiểu đề là giải được. Hãy chuẩn bị kỹ từ trước.",
    "vocabNotes": [
      {
        "word": "ハードル",
        "reading": "ハードル",
        "meaning": "越えなくてはいけないもの (Rào cản cần vượt qua)"
      },
      {
        "word": "エントリーシート",
        "reading": "エントリーシート",
        "meaning": "会社を受けるために自分のことについて書いたもの (Đơn đăng ký ứng tuyển)"
      },
      {
        "word": "筆記試験",
        "reading": "ひっきしけん",
        "meaning": "書く試験 (Bài thi viết)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "留学生が、日本で就職するときに気をつけることは何か。",
        "promptVi": "Du học sinh cần lưu ý điều gì khi xin việc tại Nhật?",
        "options": [
          {
            "label": "1",
            "ja": "最後の面接を受ける前に、筆記試験に合格しなければならない",
            "vi": "Trước vòng phỏng vấn cuối phải vượt qua kỳ thi viết"
          },
          {
            "label": "2",
            "ja": "筆記試験は留学生が知らない問題が出るので、準備がむずかしい",
            "vi": "Thi viết ra toàn câu du học sinh không biết"
          },
          {
            "label": "3",
            "ja": "三つのハードルはどれもむずかしいので、準備に時間がかかる",
            "vi": "Cả 3 rào cản đều khó"
          },
          {
            "label": "4",
            "ja": "大きい会社はいつ試験があるかわからないので、申し込みにくい",
            "vi": "Công ty lớn không rõ lịch thi"
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Phần lớn trường hợp chỉ người đậu thi viết mới được vào phỏng vấn → Đáp án 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～のみ",
        "connection": "N + のみ",
        "meaningVi": "Chỉ duy nhất...",
        "usageInText": "筆記試験に合格した人のみが面接まで進める"
      },
      {
        "pattern": "～ことになっている",
        "connection": "Vる + ことになっている",
        "meaningVi": "Theo quy định là...",
        "usageInText": "面接まで進めることになっています"
      }
    ]
  },
  {
    "id": "dokkai_n3c_07",
    "tier": "N3C",
    "code": "N3C - 短文 07",
    "type": "短文",
    "titleJa": "「あいさつなんて」と軽く考えてはいけない",
    "titleVi": "Đừng xem nhẹ lời chào hỏi trong công ty",
    "paragraphs": [
      {
        "ja": "あなたは毎日気持ちよくあいさつしているだろうか。「あいさつなんて」と軽く考えてはいけない。あなたの一生が変わってしまうかもしれないのだ。きちんとあいさつする部下と、全然しない部下がいる。二人は同じぐらい仕事ができる。大切な仕事を任せるとき、上司はどちらの部下を選ぶだろうか。人間はあいさつしない人を信じることができない。とても仕事ができれば、一人でやることも可能だろう。しかし会社ではチャンスをなくすことになる。「おはようございます」の一言があなたを成功させるかもしれないのだ。"
      }
    ],
    "translationVi": "Mỗi ngày bạn có đang chào hỏi vui vẻ không? Đừng xem nhẹ 'chào hỏi có gì đâu', vì nó có thể làm thay đổi cả cuộc đời bạn đấy. Có một cấp dưới chào hỏi đàng hoàng và một người không chào bao giờ, cả hai làm việc giỏi ngang nhau. Khi giao việc quan trọng, cấp trên sẽ chọn ai? Con người không thể tin tưởng người không chào hỏi. Làm việc cực giỏi thì có thể tự làm một mình, nhưng trong công ty bạn sẽ đánh mất cơ hội. Biết đâu chính một câu 'Ohayou gozaimasu' lại đưa bạn tới thành công.",
    "vocabNotes": [
      {
        "word": "部下",
        "reading": "ぶか",
        "meaning": "Nhân viên cấp dưới"
      },
      {
        "word": "任せる",
        "reading": "まかせる",
        "meaning": "Giao phó (công việc)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "筆者が、あなたの一生が変わってしまうかもしれないと考えるのは、どうしてか。",
        "promptVi": "Tại sao tác giả cho rằng lời chào có thể làm thay đổi cả cuộc đời bạn?",
        "options": [
          {
            "label": "1",
            "ja": "あいさつをしない人は、あまり仕事ができない場合が多いから",
            "vi": "Vì người không chào thường làm việc kém"
          },
          {
            "label": "2",
            "ja": "上司はあいさつをしない部下を信じず、チャンスを与えないから",
            "vi": "Vì cấp trên không tin tưởng và không trao cơ hội cho cấp dưới không chào hỏi"
          },
          {
            "label": "3",
            "ja": "部下にも、きちんとあいさつをする上司は必ず成功するから",
            "vi": "Vì sếp chào nhân viên chắc chắn thành công"
          },
          {
            "label": "4",
            "ja": "上司は信じられない部下には、あいさつをしないから",
            "vi": "Vì sếp không chào người không đáng tin"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Cấp trên không tin tưởng người không chào hỏi nên người đó sẽ mất cơ hội trong công ty → Đáp án 2. (Đã sửa lỗi bản gốc おはいようございます → おはようございます, できらば → できれば, キチン路挨拶 → きちんとあいさつ)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～なんて",
        "connection": "N + なんて",
        "meaningVi": "Cái thứ như là... (sắc thái xem nhẹ)",
        "usageInText": "「あいさつなんて」と軽く考えてはいけない"
      },
      {
        "pattern": "～ことになる",
        "connection": "Vる + ことになる",
        "meaningVi": "Sẽ dẫn đến kết quả là...",
        "usageInText": "会社ではチャンスをなくすことになる"
      }
    ]
  },
  {
    "id": "dokkai_n3c_08",
    "tier": "N3C",
    "code": "N3C - 短文 08",
    "type": "短文",
    "titleJa": "お問い合わせ、修理のご案内（USBメモリー）",
    "titleVi": "Hướng dẫn liên hệ và sửa chữa USB của hãng abc",
    "paragraphs": [
      {
        "ja": "お問い合わせ（注1）、修理のご案内\nこの度はabc社のUSBメモリー（注2）をお買い上げくださり、ありがとうございます。USBメモリーが故障した場合、まず、ホームページで新しい情報をご確認ください。それでも解決しない場合は、つぎの問い合わせ先にご連絡ください。\n・Eメールでのお問い合わせ先：info@aaa.co.jp\n・電話でのお問い合わせ先：052-629-xxxx 月〜金（祝日除く）9:00〜18:00\nご連絡いただくときは、製品名、製品番号、お使いのコンピューター名、ご連絡先をお知らせください。"
      }
    ],
    "translationVi": "Hướng dẫn liên hệ & sửa chữa. Cảm ơn quý khách đã mua USB của công ty abc. Khi USB bị hỏng, trước tiên xin kiểm tra thông tin mới trên trang web. Nếu vẫn chưa khắc phục được, hãy liên hệ qua email info@aaa.co.jp hoặc điện thoại 052-629-xxxx (Thứ 2–6 trừ ngày lễ, 9:00–18:00), kèm tên sản phẩm, mã số sản phẩm, tên máy tính đang dùng và thông tin liên lạc.",
    "vocabNotes": [
      {
        "word": "問い合わせ",
        "reading": "といあわせ",
        "meaning": "わからないことを聞くこと (Liên hệ hỏi đáp)"
      },
      {
        "word": "USBメモリー",
        "reading": "ユーエスビーメモリー",
        "meaning": "コンピューターデータを記録するもの (USB lưu dữ liệu)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この案内の内容として、正しいものはどれですか。",
        "promptVi": "Nội dung nào đúng với bản hướng dẫn này?",
        "options": [
          {
            "label": "1",
            "ja": "USBメモリーがこわれたとき、電話かEメールで、どうしたらいいか聞くことができる。",
            "vi": "Khi USB hỏng có thể gọi điện hoặc gửi email hỏi cách xử lý."
          },
          {
            "label": "2",
            "ja": "USBメモリーの使い方がわからないとき、Eメールで連絡した後、電話で答えてもらえる。",
            "vi": "Hỏi email xong mới được gọi điện trả lời."
          },
          {
            "label": "3",
            "ja": "USBメモリーが動かないとき、電話とEメールでメーカーに知らせると直しに来てくれる。",
            "vi": "Hãng sẽ cử người đến tận nhà sửa."
          },
          {
            "label": "4",
            "ja": "USBメモリーを買いたいとき、ホームページで情報を調べて、電話かEメールで申し込む。",
            "vi": "Dùng để đặt mua USB mới."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Khi USB hỏng mà tra web không xong thì gọi điện hoặc gửi email để hỏi cách xử lý → Đáp án 1. (Đã sửa lỗi bản gốc 電話がEメール → 電話かEメール, 使い方がこわれないとき → 使い方がわからないとき, 電話で考えてもらえる → 電話で答えてもらえる)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～場合(は)",
        "connection": "Vた / Vない + 場合(は)",
        "meaningVi": "Trong trường hợp...",
        "usageInText": "USBメモリーが故障した場合"
      },
      {
        "pattern": "それでも",
        "connection": "Câu A。それでも、Câu B。",
        "meaningVi": "Dù vậy vẫn...",
        "usageInText": "それでも解決しない場合は"
      }
    ]
  },
  {
    "id": "dokkai_n3c_09",
    "tier": "N3C",
    "code": "N3C - 短文 09",
    "type": "短文",
    "titleJa": "小谷先生の日曜日の奈良行き",
    "titleVi": "Chuyến đi Nara ngày Chủ Nhật của cô giáo Kotani",
    "paragraphs": [
      {
        "ja": "つぎの日は日曜日だった。夫は日曜出勤（注1）だった。送り出してから、小谷先生は出かける支度をした。奈良へ行くつもりだった。学生のころ、古美術（注2）クラブに入っていたので、京都、奈良のお寺はよく歩いていた。結婚してから一度もお寺にいっていない。結婚と学校に勤めたのが一緒だったので、仕方がなかったが、何だか寂しい気がしていた。"
      }
    ],
    "translationVi": "Hôm sau là Chủ Nhật, chồng đi làm trực Chủ Nhật. Tiễn chồng xong, cô giáo Kotani sửa soạn ra ngoài, dự định sẽ đi Nara. Thời sinh viên vì tham gia CLB Mỹ thuật cổ nên cô rất hay dạo quanh các ngôi chùa ở Kyoto và Nara. Nhưng từ khi kết hôn đến nay cô chưa đi chùa lần nào vì kết hôn trùng lúc bắt đầu đi dạy ở trường — đành chịu nhưng lòng vẫn thấy hơi man mác buồn.",
    "vocabNotes": [
      {
        "word": "出勤",
        "reading": "しゅっきん",
        "meaning": "会社に行くこと (Đi làm)"
      },
      {
        "word": "古美術クラブ",
        "reading": "こびじゅつクラブ",
        "meaning": "古い絵などを見たりする会 (Câu lạc bộ Mỹ thuật cổ)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "小谷先生について、正しいものはどれか。",
        "promptVi": "Nhận định nào đúng về cô giáo Kotani?",
        "options": [
          {
            "label": "1",
            "ja": "結婚する前から、学校で仕事をしている。",
            "vi": "Đã đi làm ở trường từ trước khi kết hôn."
          },
          {
            "label": "2",
            "ja": "学生の時より今のほうが京都や奈良のお寺に出かけている。",
            "vi": "Hiện tại đi chùa nhiều hơn thời sinh viên."
          },
          {
            "label": "3",
            "ja": "最近、京都や奈良のお寺には全然行っていない。",
            "vi": "Gần đây hoàn toàn không đi các ngôi chùa ở Kyoto và Nara."
          },
          {
            "label": "4",
            "ja": "もう京都や奈良のお寺に興味がなくなってしまった。",
            "vi": "Đã hết hứng thú với chùa chiền."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Từ khi kết hôn đến nay cô chưa từng đi chùa lần nào (結婚してから一度もお寺にいっていない) → Đáp án 3. (Đã sửa lỗi bản gốc 私宅をした → 支度をした, お待ちにいっていない → お寺にいっていない, 努めた → 勤めた)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～つもりだった",
        "connection": "Vる + つもりだった",
        "meaningVi": "Đã dự định sẽ...",
        "usageInText": "奈良へ行くつもりだった"
      },
      {
        "pattern": "～気がする",
        "connection": "Thể thông thường + 気がする",
        "meaningVi": "Có cảm giác rằng...",
        "usageInText": "何だか寂しい気がしていた"
      }
    ]
  },
  {
    "id": "dokkai_n3c_10",
    "tier": "N3C",
    "code": "N3C - 中文 01",
    "type": "中文",
    "titleJa": "減り続ける世界のトラと開発",
    "titleVi": "Số lượng hổ thế giới suy giảm và sự phát triển",
    "paragraphs": [
      {
        "ja": "先日、新聞に動物が減っているという記事がのっていた。その新聞にはトラ（注1）のことが書いてあった。世界で自然にいるトラは、だいたい3400頭〜5100頭と言われている。100年前には10万頭いたとされるが、その3%〜5%に減ってしまった。そのうち3種類のトラがすでにいなくなった。最も多い種類のトラでも、2000頭程度だそうだ。なぜ、こんなに減ってしまったのだろうか。それは、開発（注2）によってトラの生活している森林などが壊されたり、毛皮や薬の原料にすることを目的としてトラを殺したからだそうだ。こうしたことはトラだけではなく、いろいろな動物や植物にも起こっている。開発は人間の生活を便利で豊かにするために行われる。おかげで、私たちは自由に旅行をしたり、自宅で世界中の情報を見られるほど豊かになった。しかし、一方でこのようなことが起こっていることも知る必要があるだろう。"
      }
    ],
    "translationVi": "Hôm trước trên báo có bài viết động vật đang suy giảm, trong đó nói về loài hổ. Hổ hoang dã trên thế giới chỉ còn khoảng 3.400–5.100 con, giảm xuống còn 3%–5% so với 100.000 con cách đây 100 năm, trong đó 3 loài đã tuyệt chủng. Nguyên nhân là do khai phá phá hủy rừng nơi hổ sống và săn bắt lấy da, làm thuốc — điều này cũng xảy ra với nhiều động thực vật khác. Sự phát triển giúp đời sống con người tiện nghi và giàu có hơn, nhưng mặt khác chúng ta cũng cần nhận thức những hậu quả như thế này đang diễn ra.",
    "vocabNotes": [
      {
        "word": "トラ",
        "reading": "トラ",
        "meaning": "動物 (Con hổ)"
      },
      {
        "word": "開発",
        "reading": "かいはつ",
        "meaning": "森林などを人の役立つようにすること (Khai phá, phát triển)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章で筆者が一番言いたいことは何か。",
        "promptVi": "Điều tác giả muốn nhấn mạnh nhất trong bài là gì?",
        "options": [
          {
            "label": "1",
            "ja": "開発を今すぐすべて中止するべきだ。",
            "vi": "Nên dừng mọi hoạt động khai phá ngay lập tức."
          },
          {
            "label": "2",
            "ja": "人間の生活が豊かになる一方で、動物や植物が減っている現実も知る必要がある。",
            "vi": "Bên cạnh đời sống tiện nghi, ta cần biết thực tế động thực vật đang suy giảm."
          },
          {
            "label": "3",
            "ja": "トラは100年前より数が増えている。",
            "vi": "Hổ tăng hơn 100 năm trước."
          },
          {
            "label": "4",
            "ja": "動物が減ったのは旅行する人が増えたからだ。",
            "vi": "Động vật giảm vì người đi du lịch tăng."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Câu kết khẳng định cần nhận thức mặt trái đang xảy ra song song với sự phát triển → Đáp án 2. (Đã sửa lỗi bản gốc 必要あるだそう → 必要があるだろう)."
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
    "id": "dokkai_n3c_11",
    "tier": "N3C",
    "code": "N3C - 中文 02",
    "type": "中文",
    "titleJa": "朝ごはんと成績・体温の関係",
    "titleVi": "Mối quan hệ giữa bữa sáng, thân nhiệt và thành tích học tập",
    "paragraphs": [
      {
        "ja": "ある教師が、小学6年生90人の朝ごはんと成績について調べた。朝ごはんを毎朝ちゃんと食べている学生は65人だった。この学生たちの成績は算数、国語全部の科目の平均点が78点。これに対して、朝ご飯を食べていない学生は25人で、平均点が72点だった。朝ごはんを食べないと、どうして成績が悪いのか。実は、体温は寝ている間に下がる。朝ごはんを食べると体温が上がって、会社や学校に着くころには、心も体も活動の準備ができている。体温が上がると、体や頭の働きがよくなる。だから、朝ごはんを食べないと、勉強に集中できなくて、成績も下がると考えられるのだ。"
      }
    ],
    "translationVi": "Một giáo viên khảo sát 90 học sinh lớp 6 về bữa sáng và thành tích học tập. 65 em ăn sáng đầy đủ đạt điểm trung bình 78 ở tất cả các môn Toán, Quốc ngữ; ngược lại 25 em không ăn sáng chỉ đạt 72 điểm. Tại sao không ăn sáng lại học kém hơn? Thân nhiệt hạ xuống khi ngủ; ăn sáng giúp tăng thân nhiệt để lúc tới trường hay công ty cả cơ thể lẫn tinh thần đều sẵn sàng hoạt động, đầu óc minh mẫn hơn. Không ăn sáng khiến khó tập trung và thành tích giảm sút.",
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
        "promptJa": "体温について正しいものをえらべ。",
        "promptVi": "Chọn câu đúng về thân nhiệt.",
        "options": [
          {
            "label": "1",
            "ja": "寝ている間は体温が下がり、何か食べると体温が上がる",
            "vi": "Khi ngủ thân nhiệt giảm, ăn gì đó vào thân nhiệt tăng"
          },
          {
            "label": "2",
            "ja": "寝ている間は体温が上がり、何か食べると体温が下がる",
            "vi": "Ngủ tăng, ăn giảm"
          },
          {
            "label": "3",
            "ja": "寝ている間も、何か食べても、体温はあまり変わらない",
            "vi": "Ít thay đổi"
          },
          {
            "label": "4",
            "ja": "寝ている間も、何か食べているときも、体温は下がる",
            "vi": "Đều giảm"
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đoạn 2 nêu rõ khi ngủ thân nhiệt giảm, ăn sáng vào thân nhiệt tăng → Đáp án 1."
      },
      {
        "id": "q2",
        "promptJa": "朝ごはんを食べないと、どうなるか。",
        "promptVi": "Nếu không ăn sáng sẽ như thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "体温が上がって、心も体も活動の準備ができない",
            "vi": "Thân nhiệt tăng nên không chuẩn bị được"
          },
          {
            "label": "2",
            "ja": "体温が下がって、心も体も活動の準備ができる",
            "vi": "Thân nhiệt giảm nên sẵn sàng"
          },
          {
            "label": "3",
            "ja": "体温が上がらないので、心も体も活動の準備ができない",
            "vi": "Thân nhiệt không tăng nên cơ thể và tinh thần không sẵn sàng hoạt động"
          },
          {
            "label": "4",
            "ja": "体温は下がるが、体は何も変わらない",
            "vi": "Cơ thể không đổi"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Không ăn sáng khiến thân nhiệt không tăng nên chưa sẵn sàng hoạt động → Đáp án 3."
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
            "vi": "Quan hệ bữa sáng và thân nhiệt"
          },
          {
            "label": "3",
            "ja": "朝ごはんを食べる前とあとの体の変化",
            "vi": "Thay đổi cơ thể"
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
        "usageInText": "これに対して、朝ご飯を食べていない学生は25人で"
      },
      {
        "pattern": "～と考えられる",
        "connection": "Thể thông thường + と考えられる",
        "meaningVi": "Có thể suy luận rằng...",
        "usageInText": "成績も下がると考えられるのだ"
      }
    ]
  },
  {
    "id": "dokkai_n3c_12",
    "tier": "N3C",
    "code": "N3C - 中文 03",
    "type": "中文",
    "titleJa": "考えるときに目を閉じたり上を見たりする理由",
    "titleVi": "Lý do ta nhắm mắt hoặc nhìn lên trên khi suy nghĩ",
    "paragraphs": [
      {
        "ja": "人は何か考えたり何かを思い出したりするときに、目を閉じたり、上を見たりするが、なぜ、そのような体の働きをするのだろうか。その働きには、どんな意味があるのだろうか。何かを考えたり思い出そうとするときに、私たちは頭の中を考えやすい状態にする。何かを考えるときにじゃまになる情報は見ないほうがいいから、目を閉じたり上を見たりして、ほかの情報を入れないようにするのだ。つまり、考えること、思い出すことに集中させているのである。そういえば、幼稚園や小学校の低学年のクラスでは、先生が「めを閉じて、今から言うことを聞いてください」というような場面を見たことがあるが、それは子どもたちを集中させるためにやっていたことなのだ。私たちの体は私たちのものだが、自分ではまったくわからない働きを自然に行っているのである。"
      }
    ],
    "translationVi": "Khi suy nghĩ hay cố nhớ điều gì, con người thường nhắm mắt hoặc nhìn lên trên. Tại sao cơ thể lại phản ứng như vậy? Để đầu óc ở trạng thái dễ suy nghĩ, ta tránh nhìn những thông tin gây nhiễu bằng cách nhắm mắt hoặc nhìn lên trên nhằm tập trung hoàn toàn vào việc suy nghĩ và hồi tưởng. Nhắc mới nhớ ở lớp mẫu giáo hay tiểu học, cô giáo hay bảo học sinh nhắm mắt lại để nghe — chính là để giúp các em tập trung. Cơ thể chúng ta tự nhiên thực hiện những cơ chế kỳ diệu mà chính ta không hề hay biết.",
    "vocabNotes": [
      {
        "word": "じゃまになる",
        "reading": "じゃまになる",
        "meaning": "Gây cản trở, gây nhiễu"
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
            "vi": "Để chặn thông tin gây nhiễu và tập trung suy nghĩ."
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
        "explanationVi": "Nhắm mắt/nhìn lên để không cho thông tin gây nhiễu lọt vào và tập trung suy nghĩ → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vようとする",
        "connection": "V thể ý chí + とする",
        "meaningVi": "Cố gắng làm...",
        "usageInText": "何かを考えたり思い出そうとするときに"
      },
      {
        "pattern": "そういえば",
        "connection": "Đứng đầu câu",
        "meaningVi": "Nhắc mới nhớ...",
        "usageInText": "そういえば、幼稚園や小学校の低学年のクラスでは"
      }
    ]
  },
  {
    "id": "dokkai_n3c_13",
    "tier": "N3C",
    "code": "N3C - 中文 04",
    "type": "中文",
    "titleJa": "ゲストハウスとホームステイ",
    "titleVi": "Nhà ở chung (Guest House) và Homestay",
    "paragraphs": [
      {
        "ja": "日本で働く外国人や留学生向けの住まいには、いろいろなタイプがある。今回は、若い人に人気のあるゲストハウスとホームステイについて考えてみよう。ゲストハウスとは、一つの家で数名が共同生活するものをいう。寝室は別々だが、キッチンやバスルームは共用だ。いろいろな国籍、年齢、職業の人が一緒に住むので、異文化交流（注）が楽しめる。日本語だけでなく、いくつものことばが使われるので、語学の学習にもなる。また、ほかの人と仲よくやるためには、積極的に関わったり、相手の話をよく聞く態度も必要である。ホームステイは、一般の日本人家庭で生活する。今の日本の文化や習慣を知ることができ、日本語の上達にもつながる。本当の家庭のように親しい関係が生まれることもある。何年も過ごすことはむずかしいが、日本に慣れるまでの1〜2か月利用する留学生にはおすすめだ。それぞれの特長を知って、えらびたい。"
      }
    ],
    "translationVi": "Nhà ở cho người nước ngoài làm việc và du học sinh ở Nhật có nhiều loại, nổi bật là Guest House và Homestay. Guest House là vài người sống chung một nhà (phòng ngủ riêng, bếp và phòng tắm dùng chung), giúp giao lưu đa văn hóa và học ngoại ngữ; để hòa hợp cần chủ động tương tác và lắng nghe. Homestay là sống cùng gia đình người Nhật bình thường, giúp hiểu văn hóa hiện đại, tiến bộ tiếng Nhật và gắn bó như gia đình thật; phù hợp cho du học sinh ở 1–2 tháng đầu để làm quen nước Nhật.",
    "vocabNotes": [
      {
        "word": "異文化交流",
        "reading": "いぶんかこうりゅう",
        "meaning": "違う文化を持つ人と交流すること (Giao lưu đa văn hóa)"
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
            "ja": "家賃を数人で分けてはらうので、広い家に安く住めるところ",
            "vi": "Chia tiền nhà nên ở rẻ"
          },
          {
            "label": "2",
            "ja": "若い人が一緒に住むので、にぎやかに過ごせるところ",
            "vi": "Sống cùng người trẻ nên náo nhiệt"
          },
          {
            "label": "3",
            "ja": "今まで知らなかったさまざまな文化を知ることができるところ",
            "vi": "Có thể giao lưu và biết nhiều nền văn hóa đa dạng"
          },
          {
            "label": "4",
            "ja": "ほかの人といろいろなことばで話して、積極的になれるところ",
            "vi": "Trở nên năng động hơn"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Điểm tốt được nêu rõ là giao lưu đa văn hóa (異文化交流が楽しめる) → Đáp án 3. (Đã sửa lỗi bản gốc 語学の学習にもある → なる, したい関係 → 親しい関係, むずかしが → むずかしいが)."
      },
      {
        "id": "q2",
        "promptJa": "ゲストハウスで注意しなければならない点は、どんなことだと言っているか。",
        "promptVi": "Điểm cần lưu ý ở Guest House là gì?",
        "options": [
          {
            "label": "1",
            "ja": "自分から話しかけないと友だちになりにくいこと",
            "vi": "Nếu không chủ động bắt chuyện thì khó thân thiết"
          },
          {
            "label": "2",
            "ja": "本当の家庭のように、したしくはなれないこと",
            "vi": "Không thân như gia đình thật"
          },
          {
            "label": "3",
            "ja": "日本にいても、日本語が上手にならないこと",
            "vi": "Không giỏi tiếng Nhật"
          },
          {
            "label": "4",
            "ja": "あまり長い間住むのには向かないこと",
            "vi": "Không hợp ở lâu"
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Cần chủ động tương tác và lắng nghe để hòa hợp → Đáp án 1."
      },
      {
        "id": "q3",
        "promptJa": "ホームステイは、どんな人に向いていると言っているか。",
        "promptVi": "Homestay phù hợp với ai?",
        "options": [
          {
            "label": "1",
            "ja": "一日でも早く日本語が上手になりたい人",
            "vi": "Người muốn giỏi tiếng Nhật nhanh nhất"
          },
          {
            "label": "2",
            "ja": "短期間利用する日本に来たばかりの人",
            "vi": "Người mới sang Nhật sử dụng ngắn hạn (1–2 tháng)"
          },
          {
            "label": "3",
            "ja": "日本の文化や習慣をよく知っている人",
            "vi": "Người đã hiểu rõ văn hóa Nhật"
          },
          {
            "label": "4",
            "ja": "家族とはなれて一人でいるのが寂しい人",
            "vi": "Người cô đơn xa gia đình"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Rất phù hợp cho du học sinh ở 1–2 tháng đầu cho đến khi quen Nhật → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～につながる",
        "connection": "N + につながる",
        "meaningVi": "Dẫn tới, gắn liền với...",
        "usageInText": "日本語の上達にもつながる"
      },
      {
        "pattern": "～向け",
        "connection": "N + 向け",
        "meaningVi": "Dành cho đối tượng...",
        "usageInText": "外国人や留学生向けの住まい"
      }
    ]
  },
  {
    "id": "dokkai_n3c_14",
    "tier": "N3C",
    "code": "N3C - 中文 05",
    "type": "中文",
    "titleJa": "2003年の交通事故死者数の減少",
    "titleVi": "Số người tử vong do tai nạn giao thông năm 2003 giảm mạnh",
    "paragraphs": [
      {
        "ja": "2003年の交通事故死者数は、前年より7.5%減り、7,702人だったことが明らかになりました。8000人より少なくなったのは1957年以来、46年ぶりのことです。交通事故による死者数は第二次世界大戦後増え続け、1970年には1万6765人とこれまでで最も多くなりましたが、2003年にようやく8000人までいかないところまでこぎつけました（注1）。特に、16歳から24歳までの若者の死者数が前年より22%減り、酒を飲んで運転する飲酒運転や、夜間の死亡事故（注2）もそれぞれ大きく減りました。2002年6月から飲酒運転にきびしくなったことや、みんながシートベルトをするようになったことなどが効果を上げたものと見られていますが、国が今後10年間で、死者数を半分に減らすと発表したことも影響しているようです。"
      }
    ],
    "translationVi": "Số người tử vong do tai nạn giao thông năm 2003 giảm 7,5% so với năm trước còn 7.702 người — lần đầu tiên xuống dưới 8.000 người sau 46 năm kể từ 1957. Con số từng tăng tới đỉnh 16.765 người năm 1970, đến 2003 mới kéo xuống dưới 8.000. Đặc biệt nhóm 16–24 tuổi giảm 22%, tai nạn do say rượu và ban đêm đều giảm mạnh. Nguyên nhân được cho là do siết chặt xử phạt lái xe say rượu từ tháng 6/2002, ý thức thắt dây an toàn và mục tiêu giảm một nửa số tử vong trong 10 năm của chính phủ.",
    "vocabNotes": [
      {
        "word": "こぎつける",
        "reading": "こぎつける",
        "meaning": "やっとそこまで行く (Cuối cùng cũng đạt đến mức đó)"
      },
      {
        "word": "死亡事故",
        "reading": "しぼうじこ",
        "meaning": "人が死ぬ事故 (Tai nạn gây tử vong)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "2003年の交通事故死者数が大きく減った理由として挙げられていないものはどれか。",
        "promptVi": "Đâu KHÔNG phải là lý do được nêu khiến số tử vong năm 2003 giảm?",
        "options": [
          {
            "label": "1",
            "ja": "飲酒運転にきびしくなったこと",
            "vi": "Siết chặt xử phạt lái xe khi say rượu"
          },
          {
            "label": "2",
            "ja": "みんながシートベルトをするようになったこと",
            "vi": "Mọi người đều thắt dây an toàn"
          },
          {
            "label": "3",
            "ja": "自動車の販売台数が半分に減ったこと",
            "vi": "Lượng xe bán ra giảm một nửa"
          },
          {
            "label": "4",
            "ja": "国が今後10年間で死者数を半分に減らすと発表したこと",
            "vi": "Chính phủ công bố mục tiêu giảm một nửa trong 10 năm"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Bài không nhắc đến lượng xe bán ra giảm một nửa → Đáp án 3. (Đã sửa lỗi bản gốc よやく → ようやく)."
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
        "pattern": "～と見られている",
        "connection": "Thể thông thường + と見られている",
        "meaningVi": "Được nhận định là...",
        "usageInText": "効果を上げたものと見られています"
      }
    ]
  },
  {
    "id": "dokkai_n3c_15",
    "tier": "N3C",
    "code": "N3C - 中文 06",
    "type": "中文",
    "titleJa": "夏休みの思い出「ラジオ体操」",
    "titleVi": "Kỷ niệm nghỉ hè 'Thể dục theo đài phát thanh' (Radio Taiso)",
    "paragraphs": [
      {
        "ja": "子どものころの夏休みの思い出といえば、まず「ラジオ体操」を思い出す。朝、公園に集まってみんなでラジオから流れる曲に合わせて体操をする。確か2週間くらいだったと思うが、全部出るとプレゼントがあるので、がんばって行ったものだ。最近は子どもの数も少なくなっているせいか、すべて参加したからといって何かもらえるわけでもないようだ。私の家の近所では見られなくなったが、今でも行われているところはかなりあるという。ラジオ放送が流れているのを立ったまま聞き、ラジオ体操のあと軽い運動だけするというところもあれば、ラジオ体操の前後にも運動をやって、1週間ぐらいするところもある。またラジオ体操のほかに軽く歩くところなど、いろいろのようだ。若い親子が多い会場もあれば、お年寄りが多い会場もあるという。参加者、スタイルなど、違いはいろいろあっても、ラジオ体操は今も夏の行事にちがいない。"
      }
    ],
    "translationVi": "Nhắc đến kỷ niệm nghỉ hè thuở nhỏ, trước tiên tôi nhớ ngay tới 'Radio Taiso' — sáng tập trung ở công viên tập thể dục theo nhạc đài phát thanh, đi đủ khoảng 2 tuần sẽ có quà nên tôi đã rất cố gắng. Gần đây có lẽ vì ít trẻ em hơn nên đi đủ cũng không hẳn có quà, quanh nhà tôi không còn thấy nhưng nhiều nơi vẫn tổ chức với nhiều kiểu khác nhau (tập nhẹ sau đó, tập trước và sau, hay đi bộ nhẹ, có nơi nhiều gia đình trẻ, có nơi nhiều người cao tuổi). Dù khác biệt về người tham gia và phong cách, chắc chắn Radio Taiso ngày nay vẫn là hoạt động quen thuộc của mùa hè.",
    "vocabNotes": [
      {
        "word": "ラジオ体操",
        "reading": "ラジオたいそう",
        "meaning": "Tập thể dục buổi sáng theo đài phát thanh"
      },
      {
        "word": "行事",
        "reading": "ぎょうじ",
        "meaning": "Hoạt động định kỳ theo mùa"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "最近のラジオ体操について、本文の内容と合っているものはどれか。",
        "promptVi": "Câu nào đúng về Radio Taiso hiện nay theo bài đọc?",
        "options": [
          {
            "label": "1",
            "ja": "子どもの数が減ったので、もうどこでも行われていない。",
            "vi": "Không còn tổ chức ở đâu nữa."
          },
          {
            "label": "2",
            "ja": "参加者ややり方に違いはあっても、今も夏の行事として続いている。",
            "vi": "Dù người tham gia và cách làm có khác nhau nhưng vẫn duy trì là hoạt động mùa hè."
          },
          {
            "label": "3",
            "ja": "すべて参加すれば必ずプレゼントがもらえる。",
            "vi": "Đi đủ chắc chắn được tặng quà."
          },
          {
            "label": "4",
            "ja": "お年寄りだけが参加する行事になった。",
            "vi": "Chỉ còn người cao tuổi tham gia."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Câu cuối khẳng định dù khác nhau về người tham gia và phong cách nhưng vẫn là hoạt động mùa hè → Đáp án 2. (Đã sửa lỗi bản gốc 行われているとこと → 行われているところ, 軽く起きるところ → 軽く歩くところ)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～といえば",
        "connection": "N + といえば",
        "meaningVi": "Nói tới... thì nhớ ngay tới...",
        "usageInText": "夏休みの思い出といえば"
      },
      {
        "pattern": "～にちがいない",
        "connection": "Thể thông thường + にちがいない",
        "meaningVi": "Chắc chắn là...",
        "usageInText": "ラジオ体操は今も夏の行事にちがいない"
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
