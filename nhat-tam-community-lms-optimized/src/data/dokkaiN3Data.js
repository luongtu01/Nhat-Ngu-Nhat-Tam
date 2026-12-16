// =============================================================================
// KHO BÀI ĐỌC HIỂU N3 (読解 N3) — CHIA 3 CẤP ĐỘ N3A / N3B / N3C
// Đã rà soát lỗi chính tả, đáp án & tổng hợp ngữ pháp đặc trưng cho từng bài
// =============================================================================

export const DOKKAI_N3_TIERS = [
  {
    "id": "N3A",
    "label": "N3A",
    "title": "Đọc hiểu N3A — Đoạn văn ngắn & Tin nhắn thực tế",
    "subtitle": "Nền tảng đọc hiểu N3: thư từ, thông báo, hội thoại đời sống (N3読解問題55+)",
    "colorKey": "indigo"
  },
  {
    "id": "N3B",
    "label": "N3B",
    "title": "Đọc hiểu N3B — Kỹ năng đọc hiểu trung cấp",
    "subtitle": "Luyện nắm ý chính, suy luận & quan điểm tác giả (Shinkanzen N3 Dokkai)",
    "colorKey": "emerald"
  },
  {
    "id": "N3C",
    "label": "N3C",
    "title": "Đọc hiểu N3C — Đoạn văn ngắn & trung văn nâng cao",
    "subtitle": "Tổng hợp bài đọc ngắn và trung văn sát đề thi JLPT N3 (短文・中文)",
    "colorKey": "rose"
  }
];

export const DOKKAI_N3_LESSONS = [
  {
    "id": "dokkai_n3a_01",
    "tier": "N3A",
    "code": "N3A - Bài 1",
    "type": "短文 (Thông báo)",
    "titleJa": "図書館の利用時間変更のお知らせ",
    "titleVi": "Thông báo thay đổi giờ mở cửa thư viện",
    "paragraphs": [
      {
        "ja": "利用者の皆様へ。いつも市民図書館をご利用いただき、ありがとうございます。",
        "vi": "Kính gửi quý bạn đọc. Xin chân thành cảm ơn quý vị đã luôn sử dụng Thư viện Thành phố."
      },
      {
        "ja": "来月4月1日より、平日の開館時間をこれまでの午前9時30分から午前9時に早めることになりました。また、閉館時間も午後7時から午後8時まで延長いたします。",
        "vi": "Kể từ ngày 1 tháng 4 tới, giờ mở cửa các ngày trong tuần sẽ được đẩy sớm từ 9:30 sáng lên 9:00 sáng. Đồng thời, giờ đóng cửa cũng được kéo dài từ 7:00 tối đến 8:00 tối."
      },
      {
        "ja": "なお、土曜日・日曜日・祝日の開館時間は従来どおり午前9時30分から午後5時までです。毎週月曜日は休館日となっておりますので、ご注意ください。",
        "vi": "Tuy nhiên, giờ mở cửa Thứ Bảy, Chủ Nhật và ngày lễ vẫn giữ nguyên như trước là từ 9:30 sáng đến 5:00 chiều. Xin lưu ý thư viện đóng cửa nghỉ vào Thứ Hai hằng tuần."
      }
    ],
    "vocabNotes": [
      {
        "word": "開館時間",
        "reading": "かいかんじかん",
        "meaning": "Giờ mở cửa (thư viện, bảo tàng)"
      },
      {
        "word": "延長する",
        "reading": "えんちょうする",
        "meaning": "Kéo dài thêm (thời gian)"
      },
      {
        "word": "従来どおり",
        "reading": "じゅうらいどおり",
        "meaning": "Như trước đây, giữ nguyên như cũ"
      },
      {
        "word": "休館日",
        "reading": "きゅうかんび",
        "meaning": "Ngày đóng cửa nghỉ định kỳ"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "4月1日から、水曜日の図書館は何時から何時まで開いていますか。",
        "promptVi": "Từ ngày 1 tháng 4, vào Thứ Tư thư viện mở cửa từ mấy giờ đến mấy giờ?",
        "options": [
          {
            "label": "1",
            "ja": "午前9時30分から午後7時まで",
            "vi": "Từ 9:30 sáng đến 7:00 tối"
          },
          {
            "label": "2",
            "ja": "午前9時から午後8時まで",
            "vi": "Từ 9:00 sáng đến 8:00 tối"
          },
          {
            "label": "3",
            "ja": "午前9時30分から午後5時まで",
            "vi": "Từ 9:30 sáng đến 5:00 chiều"
          },
          {
            "label": "4",
            "ja": "午前9時から午後7時まで",
            "vi": "Từ 9:00 sáng đến 7:00 tối"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Thứ Tư là ngày thường (平日), từ 1/4 mở sớm hơn lúc 9:00 sáng và kéo dài đến 8:00 tối (đáp án 2)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～より（Mốc thời gian）",
        "connection": "Danh từ thời gian + より",
        "meaningVi": "Kể từ... (trang trọng hơn から)",
        "usageInText": "来月4月1日より (Kể từ ngày 1/4 tới)"
      },
      {
        "pattern": "～ことになりました",
        "connection": "Vる + ことになりました",
        "meaningVi": "Đã được quyết định là... (quy định từ tổ chức)",
        "usageInText": "午前9時に早めることになりました"
      },
      {
        "pattern": "～どおり",
        "connection": "Danh từ + どおり",
        "meaningVi": "Đúng như..., giữ nguyên như...",
        "usageInText": "従来どおり (như trước đây)"
      }
    ]
  },
  {
    "id": "dokkai_n3a_02",
    "tier": "N3A",
    "code": "N3A - Bài 2",
    "type": "短文 (Email công việc)",
    "titleJa": "会議の日程変更のお願い",
    "titleVi": "Đề nghị thay đổi lịch họp",
    "paragraphs": [
      {
        "ja": "営業部の皆様。お疲れ様です。企画課の佐藤です。",
        "vi": "Kính gửi các anh chị phòng Kinh doanh. Anh chị vất vả rồi ạ. Tôi là Sato thuộc phòng Kế hoạch."
      },
      {
        "ja": "今週の木曜日、午後2時から予定していた新商品の打ち合わせですが、急な出張が入ってしまったため、日程を変更させていただけないでしょうか。",
        "vi": "Về buổi họp thảo luận sản phẩm mới dự kiến vào 2 giờ chiều Thứ Năm tuần này, vì tôi có chuyến công tác đột xuất nên xin phép đổi lịch có được không ạ?"
      },
      {
        "ja": "代わりに、来週の火曜日か水曜日の午後ならいつでも空いております。ご都合のよい日時を明日までにお知らせください。",
        "vi": "Thay vào đó, buổi chiều Thứ Ba hoặc Thứ Tư tuần sau lúc nào tôi cũng rảnh. Xin vui lòng báo lại ngày giờ thuận tiện cho anh chị trước ngày mai."
      }
    ],
    "vocabNotes": [
      {
        "word": "打ち合わせ",
        "reading": "うちあわせ",
        "meaning": "Cuộc họp bàn, trao đổi trước"
      },
      {
        "word": "出張",
        "reading": "しゅっちょう",
        "meaning": "Đi công tác"
      },
      {
        "word": "都合がいい",
        "reading": "つごうがいい",
        "meaning": "Thuận tiện (về lịch trình)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "佐藤さんがこのメールを書いた一番の目的は何ですか。",
        "promptVi": "Mục đích chính anh Sato viết email này là gì?",
        "options": [
          {
            "label": "1",
            "ja": "新商品の説明をすること",
            "vi": "Giải thích về sản phẩm mới"
          },
          {
            "label": "2",
            "ja": "出張の報告をすること",
            "vi": "Báo cáo về chuyến công tác"
          },
          {
            "label": "3",
            "ja": "打ち合わせの日時を変更してもらうこと",
            "vi": "Nhờ thay đổi ngày giờ buổi họp"
          },
          {
            "label": "4",
            "ja": "木曜日の会議を中止にすること",
            "vi": "Hủy bỏ hẳn cuộc họp Thứ Năm"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Anh Sato bị trùng lịch công tác đột xuất nên viết thư xin đổi lịch sang chiều Thứ Ba hoặc Thứ Tư tuần sau (đáp án 3)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ため（Nguyên nhân）",
        "connection": "V/A/naな/Nの + ため",
        "meaningVi": "Vì..., do... (văn phong lịch sự)",
        "usageInText": "急な出張が入ってしまったため"
      },
      {
        "pattern": "Vさせていただけないでしょうか",
        "connection": "V(sai khiến)て + いただけないでしょうか",
        "meaningVi": "Xin phép cho tôi làm... có được không ạ?",
        "usageInText": "日程を変更させていただけないでしょうか"
      },
      {
        "pattern": "代わりに",
        "connection": "Đứng đầu câu / Nの + 代わりに",
        "meaningVi": "Thay vào đó...",
        "usageInText": "代わりに、来週の火曜日か水曜日の午後なら..."
      }
    ]
  },
  {
    "id": "dokkai_n3a_03",
    "tier": "N3A",
    "code": "N3A - Bài 3",
    "type": "短文 (Đời sống)",
    "titleJa": "ジーンズを長く履くコツ",
    "titleVi": "Bí quyết mặc quần jeans bền đẹp lâu dài",
    "paragraphs": [
      {
        "ja": "ジーンズは丈夫で履きやすいので、毎日のように履いている人も多いでしょう。しかし、洗い方を間違えると、すぐに色が落ちたり、形が崩れたりしてしまいます。",
        "vi": "Quần jeans bền và dễ mặc nên hẳn có nhiều người mặc gần như mỗi ngày. Tuy nhiên, nếu giặt sai cách thì quần sẽ nhanh bị phai màu hoặc mất dáng."
      },
      {
        "ja": "長くきれいに履くためには、まずジーンズを裏返して洗うことが大切です。そうすることで、表面の摩擦が減り、色落ちを防ぐことができます。",
        "vi": "Để mặc đẹp được lâu, trước tiên việc lộn mặt trái quần jeans khi giặt rất quan trọng. Làm như vậy sẽ giảm ma sát bề mặt và ngăn ngừa phai màu."
      },
      {
        "ja": "また、干すときは直射日光を避け、風通しのよい日陰で干すようにしましょう。",
        "vi": "Ngoài ra, khi phơi hãy tránh ánh nắng trực tiếp và phơi ở nơi râm mát thoáng gió."
      }
    ],
    "vocabNotes": [
      {
        "word": "丈夫な",
        "reading": "じょうぶな",
        "meaning": "Bền chắc"
      },
      {
        "word": "裏返す",
        "reading": "うらがえす",
        "meaning": "Lộn trái lại"
      },
      {
        "word": "色落ち",
        "reading": "いろおち",
        "meaning": "Sự phai màu"
      },
      {
        "word": "直射日光",
        "reading": "ちょくしゃにっこう",
        "meaning": "Ánh nắng trực tiếp"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "ジーンズの色落ちを防ぐために、どうするのがよいと書いてありますか。",
        "promptVi": "Bài viết khuyên nên làm thế nào để ngăn quần jeans bị phai màu?",
        "options": [
          {
            "label": "1",
            "ja": "毎日欠かさず洗濯する",
            "vi": "Giặt mỗi ngày không bỏ sót"
          },
          {
            "label": "2",
            "ja": "裏返してから洗う",
            "vi": "Lộn mặt trái rồi mới giặt"
          },
          {
            "label": "3",
            "ja": "強い日差しに当てて干す",
            "vi": "Phơi dưới ánh nắng mạnh"
          },
          {
            "label": "4",
            "ja": "お湯を使って洗う",
            "vi": "Dùng nước nóng để giặt"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 2 nêu rõ: lộn mặt trái (裏返して洗う) giúp giảm ma sát và chống phai màu (đáp án 2). (Đã sửa lỗi chính tả bản gốc ジーズ → ジーンズ)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～たり～たりする",
        "connection": "Vた + り、Vた + りする",
        "meaningVi": "Lúc thì..., lúc thì... / Nào là...",
        "usageInText": "色が落ちたり、形が崩れたりしてしまいます"
      },
      {
        "pattern": "Vるためには",
        "connection": "Vる + ためには",
        "meaningVi": "Để làm được việc...",
        "usageInText": "長くきれいに履くためには"
      },
      {
        "pattern": "～ようにしましょう",
        "connection": "Vる + ようにしましょう",
        "meaningVi": "Hãy cố gắng làm...",
        "usageInText": "日陰で干すようにしましょう"
      }
    ]
  },
  {
    "id": "dokkai_n3a_04",
    "tier": "N3A",
    "code": "N3A - Bài 4",
    "type": "短文 (Sức khỏe)",
    "titleJa": "夏の冷房と体調管理",
    "titleVi": "Điều hòa mùa hè và việc giữ gìn sức khỏe",
    "paragraphs": [
      {
        "ja": "暑い夏には、冷房は欠かせないものです。しかし、部屋を冷やしすぎると、外の気温との差が大きくなり、体に大きな負担がかかります。",
        "vi": "Vào mùa hè nóng bức, điều hòa là thứ không thể thiếu. Tuy nhiên, nếu làm lạnh phòng quá mức, sự chênh lệch nhiệt độ với bên ngoài trở nên lớn và gây áp lực nặng lên cơ thể."
      },
      {
        "ja": "その結果、だるさや頭痛などの症状が出ることがあります。冷房を使うときは、室温を26度から28度くらいに設定し、直接風が体に当たらないように工夫するとよいでしょう。",
        "vi": "Kết quả là có thể xuất hiện các triệu chứng như uể oải hay đau đầu. Khi dùng điều hòa, nên đặt nhiệt độ phòng khoảng 26–28 độ và điều chỉnh sao cho gió không thổi trực tiếp vào người."
      }
    ],
    "vocabNotes": [
      {
        "word": "欠かせない",
        "reading": "かかせない",
        "meaning": "Không thể thiếu được"
      },
      {
        "word": "負担がかかる",
        "reading": "ふたんがかかる",
        "meaning": "Gây gánh nặng, áp lực"
      },
      {
        "word": "だるさ",
        "reading": "だるさ",
        "meaning": "Sự uể oải, mệt mỏi"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "夏に冷房を使うとき、気をつけたほうがいいことは何ですか。",
        "promptVi": "Khi dùng điều hòa vào mùa hè, điều nên chú ý là gì?",
        "options": [
          {
            "label": "1",
            "ja": "なるべく冷房を使わないようにする",
            "vi": "Cố gắng không dùng điều hòa"
          },
          {
            "label": "2",
            "ja": "室温を20度以下に下げる",
            "vi": "Hạ nhiệt độ phòng xuống dưới 20 độ"
          },
          {
            "label": "3",
            "ja": "室温を26〜28度にし、風が直接当たらないようにする",
            "vi": "Đặt nhiệt độ 26–28 độ và tránh gió thổi trực tiếp"
          },
          {
            "label": "4",
            "ja": "窓を全部開けたまま冷房をつける",
            "vi": "Mở hết cửa sổ khi bật điều hòa"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Câu cuối nêu rõ đặt 26–28 độ và tránh gió thổi trực tiếp vào người (đáp án 3). (Đã sửa lỗi trợ từ bản gốc 冷房な → 冷房は)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vますすぎる",
        "connection": "Vます (bỏ ます) + すぎる",
        "meaningVi": "Làm quá mức...",
        "usageInText": "部屋を冷やしすぎると"
      },
      {
        "pattern": "その結果",
        "connection": "Câu A。その結果、Câu B。",
        "meaningVi": "Kết quả là...",
        "usageInText": "その結果、だるさや頭痛などの症状が出ることがあります"
      },
      {
        "pattern": "Vることがある",
        "connection": "Vる + ことがある",
        "meaningVi": "Đôi khi / Có lúc xảy ra...",
        "usageInText": "症状が出ることがあります"
      }
    ]
  },
  {
    "id": "dokkai_n3b_01",
    "tier": "N3B",
    "code": "N3B - Bài 1",
    "type": "中文 (Kỹ năng sống)",
    "titleJa": "整理8割、整頓2割の片づけ術",
    "titleVi": "Bí quyết dọn dẹp: 8 phần lược bỏ, 2 phần sắp xếp",
    "paragraphs": [
      {
        "ja": "「部屋をきれいに片づけても、すぐまた散らかってしまう」と悩んでいる人は少なくありません。その大きな原因は、物の量が多すぎることにあります。",
        "vi": "Không ít người trăn trở rằng “dù đã dọn phòng sạch sẽ nhưng chẳng mấy chốc lại bừa bộn trở lại”. Nguyên nhân lớn nhất nằm ở việc số lượng đồ đạc quá nhiều."
      },
      {
        "ja": "片づけの基本は「整理8割、整頓2割」と言われます。「整理」とは必要な物と不要な物を分けて不要な物を捨てることであり、「整頓」とは残った物を使いやすく並べることです。",
        "vi": "Nguyên tắc cơ bản của dọn dẹp được gọi là “8 phần Sàng lọc (Seiri), 2 phần Sắp xếp (Seiton)”. “Sàng lọc” là phân loại đồ cần và không cần rồi bỏ đồ thừa đi, còn “Sắp xếp” là bố trí những đồ giữ lại sao cho dễ dùng."
      },
      {
        "ja": "多くの人は、物を減らさずに整頓ばかりしようとして失敗します。まずは思い切って不要な物を手放すことから始めれば、きれいな部屋をずっと保つことができるのです。",
        "vi": "Nhiều người thất bại vì chỉ cố sắp xếp mà không chịu giảm bớt đồ đạc. Trước tiên, nếu bắt đầu từ việc mạnh dạn bỏ đi những thứ không cần thiết, bạn sẽ có thể duy trì căn phòng gọn gàng lâu dài."
      }
    ],
    "vocabNotes": [
      {
        "word": "整理・整頓",
        "reading": "せいり・せいとん",
        "meaning": "Sàng lọc & Sắp xếp ngăn nắp"
      },
      {
        "word": "思い切って",
        "reading": "おもいきって",
        "meaning": "Mạnh dạn, dứt khoát"
      },
      {
        "word": "手放す",
        "reading": "てばなす",
        "meaning": "Buông bỏ, cho/vứt đi"
      },
      {
        "word": "保つ",
        "reading": "たもつ",
        "meaning": "Duy trì, giữ gìn"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "筆者によると、片づけに失敗する人が多い一番の理由は何ですか。",
        "promptVi": "Theo tác giả, lý do lớn nhất khiến nhiều người thất bại khi dọn dẹp là gì?",
        "options": [
          {
            "label": "1",
            "ja": "片づけをする時間が足りないから",
            "vi": "Vì không đủ thời gian dọn dẹp"
          },
          {
            "label": "2",
            "ja": "不要な物を減らさずに並べようとするから",
            "vi": "Vì chỉ cố sắp xếp mà không giảm bớt đồ thừa"
          },
          {
            "label": "3",
            "ja": "収納ボックスの数が少ないから",
            "vi": "Vì số lượng hộp đựng đồ ít"
          },
          {
            "label": "4",
            "ja": "家族が協力してくれないから",
            "vi": "Vì gia đình không chịu hợp tác"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 3 nêu rõ nhiều người thất bại vì không giảm đồ (物を減らさずに) mà chỉ lo sắp xếp (整頓ばかり). (Đã sửa lỗi in bản gốc 整理8割、整理2割 → 整理8割、整頓2割)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～少なくありません",
        "connection": "Danh từ + は少なくない",
        "meaningVi": "Không ít... (= có rất nhiều)",
        "usageInText": "悩んでいる人は少なくありません"
      },
      {
        "pattern": "AとはBことだ",
        "connection": "N1 + とは + Mệnh đề + ことだ",
        "meaningVi": "Định nghĩa: A có nghĩa là B",
        "usageInText": "「整理」とは不要な物を捨てることであり"
      },
      {
        "pattern": "Vずに",
        "connection": "Vない (bỏ ない) + ずに",
        "meaningVi": "Mà không làm... (văn viết của ～ないで)",
        "usageInText": "物を減らさずに整頓ばかりしようとして"
      }
    ]
  },
  {
    "id": "dokkai_n3b_02",
    "tier": "N3B",
    "code": "N3B - Bài 2",
    "type": "中文 (Văn hóa Nhật Bản)",
    "titleJa": "日本の稲作と四季の暮らし",
    "titleVi": "Nghề trồng lúa nước Nhật Bản và đời sống bốn mùa",
    "paragraphs": [
      {
        "ja": "日本では昔から米づくり、つまり稲作が人々の暮らしの中心にありました。春の田植えから始まり、夏の草取り、そして秋の収穫まで、季節の変化に合わせて作業が行われます。",
        "vi": "Ở Nhật Bản từ xưa việc trồng lúa, tức là nghề lúa nước, luôn nằm ở trung tâm đời sống con người. Bắt đầu từ cấy lúa mùa xuân, làm cỏ mùa hè cho đến thu hoạch mùa thu, mọi công việc đều diễn ra theo sự chuyển biến của các mùa."
      },
      {
        "ja": "田んぼに水を引いたり、台風から稲を守ったりする作業は、一人の力だけではできません。そのため、地域の人々が互いに助け合い、協力する文化が育まれました。",
        "vi": "Những công việc như dẫn nước vào ruộng hay bảo vệ lúa khỏi bão tố không thể làm chỉ bằng sức của một người. Vì thế, văn hóa người dân địa phương giúp đỡ lẫn nhau và hợp tác đã được nuôi dưỡng."
      },
      {
        "ja": "現在では農業をする人の数は減っていますが、秋に実りに感謝するお祭りなど、稲作から生まれた伝統は今も各地に受け継がれています。",
        "vi": "Ngày nay số người làm nông nghiệp đã giảm, nhưng những truyền thống sinh ra từ nghề trồng lúa như lễ hội tạ ơn mùa màng vào mùa thu vẫn được kế thừa ở khắp các địa phương."
      }
    ],
    "vocabNotes": [
      {
        "word": "稲作",
        "reading": "いなさく",
        "meaning": "Nghề trồng lúa nước"
      },
      {
        "word": "田植え",
        "reading": "たうえ",
        "meaning": "Cấy lúa"
      },
      {
        "word": "収穫",
        "reading": "しゅうかく",
        "meaning": "Thu hoạch"
      },
      {
        "word": "受け継がれる",
        "reading": "うけつがれる",
        "meaning": "Được kế thừa, truyền lại"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "日本で地域の人々が助け合う文化が育まれたのはなぜですか。",
        "promptVi": "Tại sao văn hóa giúp đỡ lẫn nhau giữa người dân địa phương lại hình thành ở Nhật Bản?",
        "options": [
          {
            "label": "1",
            "ja": "お祭りを毎年開く必要があったから",
            "vi": "Vì cần tổ chức lễ hội hằng năm"
          },
          {
            "label": "2",
            "ja": "農業をする人の数が急に増えたから",
            "vi": "Vì số người làm nông nghiệp tăng đột biến"
          },
          {
            "label": "3",
            "ja": "稲作の作業は一人だけではできず協力が必要だったから",
            "vi": "Vì việc trồng lúa không thể làm một mình mà cần sự hợp tác"
          },
          {
            "label": "4",
            "ja": "四季の変化がほとんどなかったから",
            "vi": "Vì hầu như không có sự thay đổi bốn mùa"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đoạn 2 chỉ rõ: dẫn nước và bảo vệ lúa không thể làm bằng sức 1 người nên đã hình thành văn hóa tương trợ (đáp án 3). (Đã sửa lỗi ghép nhầm câu hỏi xổ số 3億円 ở tài liệu gốc)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "つまり",
        "connection": "A、つまりB",
        "meaningVi": "Tức là..., nói cách khác...",
        "usageInText": "米づくり、つまり稲作が"
      },
      {
        "pattern": "～に合わせて",
        "connection": "Danh từ + に合わせて",
        "meaningVi": "Phù hợp với..., theo đúng...",
        "usageInText": "季節の変化に合わせて作業が行われます"
      },
      {
        "pattern": "Vます合う",
        "connection": "Vます (bỏ ます) + 合う",
        "meaningVi": "Cùng nhau làm..., làm lẫn nhau",
        "usageInText": "互いに助け合い (giúp đỡ lẫn nhau)"
      }
    ]
  },
  {
    "id": "dokkai_n3b_03",
    "tier": "N3B",
    "code": "N3B - Bài 3",
    "type": "中文 (Thiên nhiên & Tâm lý)",
    "titleJa": "桜が咲いてから散るまでの魅力",
    "titleVi": "Sức hút của hoa anh đào từ lúc nở đến khi tàn",
    "paragraphs": [
      {
        "ja": "日本人が桜を特別に愛する理由は、ただ花が美しいからだけではありません。桜は咲いてからわずか一週間ほどで散ってしまうという、はかなさに心ひかれるのです。",
        "vi": "Lý do người Nhật đặc biệt yêu hoa anh đào không chỉ vì bông hoa đẹp. Họ bị cuốn hút bởi vẻ đẹp mong manh khi hoa nở ra chỉ khoảng một tuần là đã rụng."
      },
      {
        "ja": "また、桜の季節はちょうど入学式や入社式など、新しい生活が始まる時期と重なります。不安を抱えながらも、満開の桜を見上げると、「よし、がんばろう」と少しずつ自信が湧いてくるという人も多いでしょう。",
        "vi": "Hơn nữa, mùa hoa anh đào lại trùng đúng vào dịp khai giảng hay lễ vào công ty — thời điểm bắt đầu cuộc sống mới. Hẳn có nhiều người dù mang nỗi bất an nhưng khi ngước nhìn hoa anh đào nở rộ lại cảm thấy sự tự tin dần dâng lên và tự nhủ “Nào, cố lên!”."
      }
    ],
    "vocabNotes": [
      {
        "word": "わずか",
        "reading": "わずか",
        "meaning": "Chỉ vỏn vẹn"
      },
      {
        "word": "はかなさ",
        "reading": "はかなさ",
        "meaning": "Sự mong manh, ngắn ngủi"
      },
      {
        "word": "重なる",
        "reading": "かさなる",
        "meaning": "Trùng hợp, trùng nhau"
      },
      {
        "word": "自信が湧く",
        "reading": "じしんがわく",
        "meaning": "Sự tự tin dâng lên"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "本文の内容と合っているものはどれですか。",
        "promptVi": "Nội dung nào dưới đây đúng với bài đọc?",
        "options": [
          {
            "label": "1",
            "ja": "桜は一か月以上ずっと咲き続けるので人気がある",
            "vi": "Hoa anh đào được yêu thích vì nở liên tục hơn 1 tháng"
          },
          {
            "label": "2",
            "ja": "桜が愛されるのは美しさと短い命のはかなさがあるからだ",
            "vi": "Hoa anh đào được yêu vì vẻ đẹp và nét mong manh ngắn ngủi"
          },
          {
            "label": "3",
            "ja": "桜の季節には新しい生活に不安を感じる人はいない",
            "vi": "Mùa hoa anh đào không ai thấy bất an về cuộc sống mới"
          },
          {
            "label": "4",
            "ja": "桜の花を見るだけで不安が完全になくなる",
            "vi": "Chỉ cần nhìn hoa anh đào là nỗi bất an biến mất hoàn toàn"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 1 nêu rõ không chỉ đẹp mà còn vì vẻ mong manh chỉ 1 tuần là tàn (đáp án 2). (Đã sửa lỗi bản gốc 聞いてから → 咲いてから và 地震 → 自信)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～だけではない",
        "connection": "Mệnh đề / N + だけではない",
        "meaningVi": "Không chỉ là... (mà còn có lý do khác)",
        "usageInText": "ただ花が美しいからだけではありません"
      },
      {
        "pattern": "Vてしまう",
        "connection": "Vて + しまう",
        "meaningVi": "Làm mất / Diễn tả sự tiếc nuối",
        "usageInText": "一週間ほどで散ってしまう"
      },
      {
        "pattern": "～ながらも",
        "connection": "Vます / Aい / na / N + ながらも",
        "meaningVi": "Tuy rằng... nhưng vẫn...",
        "usageInText": "不安を抱えながらも"
      }
    ]
  },
  {
    "id": "dokkai_n3c_01",
    "tier": "N3C",
    "code": "N3C - Bài 1",
    "type": "短文 (Hội thoại & Thăm hỏi)",
    "titleJa": "田中さんのお見舞い",
    "titleVi": "Đi thăm bệnh anh Tanaka",
    "paragraphs": [
      {
        "ja": "昨日、同僚から聞いた話だが、田中さんが急な病気で先週から入院したらしい。普段はとても元気な人なので、本当に驚いた。",
        "vi": "Theo chuyện hôm qua tôi nghe từ đồng nghiệp thì hình như anh Tanaka bị bệnh đột ngột nên đã nhập viện từ tuần trước. Bình thường anh ấy rất khỏe mạnh nên tôi thực sự bất ngờ."
      },
      {
        "ja": "今度の日曜日にお見舞いに行こうと思い、朝から出かける支度をした。ただ、病院の面会時間は午後2時から5時までなので、早すぎないように気をつけて出発するつもりだ。",
        "vi": "Định Chủ Nhật tới sẽ đi thăm bệnh nên từ sáng tôi đã chuẩn bị sẵn sàng. Tuy nhiên, vì giờ thăm bệnh của bệnh viện là từ 2 giờ đến 5 giờ chiều nên tôi dự định khởi hành sao cho không đến quá sớm."
      }
    ],
    "vocabNotes": [
      {
        "word": "入院する",
        "reading": "にゅういんする",
        "meaning": "Nhập viện"
      },
      {
        "word": "お見舞い",
        "reading": "おみまい",
        "meaning": "Đi thăm người ốm"
      },
      {
        "word": "支度をする",
        "reading": "したくをする",
        "meaning": "Chuẩn bị, sửa soạn"
      },
      {
        "word": "面会時間",
        "reading": "めんかいじかん",
        "meaning": "Giờ thăm bệnh nhân"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「私」が日曜日のお見舞いで気をつけようと思っていることは何ですか。",
        "promptVi": "Người viết dự định chú ý điều gì khi đi thăm bệnh vào Chủ Nhật?",
        "options": [
          {
            "label": "1",
            "ja": "午前中に病院に着くようにすること",
            "vi": "Đến bệnh viện vào buổi sáng"
          },
          {
            "label": "2",
            "ja": "面会時間より早く着きすぎないようにすること",
            "vi": "Không đến sớm quá trước giờ thăm bệnh"
          },
          {
            "label": "3",
            "ja": "同僚を全員誘って行くこと",
            "vi": "Rủ tất cả đồng nghiệp cùng đi"
          },
          {
            "label": "4",
            "ja": "午後5時を過ぎてから行くこと",
            "vi": "Đi sau 5 giờ chiều"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Câu cuối ghi rõ giờ thăm là 14:00–17:00 nên chú ý không đến quá sớm (đáp án 2). (Đã sửa lỗi bản gốc 病院したらしい → 入院したらしい và 私宅をした → 支度をした)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～らしい（Truyền đạt）",
        "connection": "Thể thông thường + らしい",
        "meaningVi": "Nghe nói là..., hình như là...",
        "usageInText": "先週から入院したらしい"
      },
      {
        "pattern": "Vようと思う",
        "connection": "V thể ý chí + と思う",
        "meaningVi": "Định sẽ làm...",
        "usageInText": "お見舞いに行こうと思い"
      },
      {
        "pattern": "～つもりだ",
        "connection": "Vる / Vない + つもりだ",
        "meaningVi": "Dự định sẽ...",
        "usageInText": "気をつけて出発するつもりだ"
      }
    ]
  },
  {
    "id": "dokkai_n3c_02",
    "tier": "N3C",
    "code": "N3C - Bài 2",
    "type": "短文 (Du lịch & Đời sống)",
    "titleJa": "京都旅行と雨の日の出会い",
    "titleVi": "Chuyến đi Kyoto và cuộc gặp gỡ ngày mưa",
    "paragraphs": [
      {
        "ja": "せっかく京都へ旅行に来たのに、朝から強い雨が降っていて、まだ一つもお寺に行っていない。しかたなく駅の近くの喫茶店に入って、熱いコーヒーを飲みながら雨がやむのを待っていた。",
        "vi": "Mất công đến Kyoto du lịch vậy mà từ sáng trời mưa rất to nên tôi vẫn chưa đi được ngôi chùa nào. Đành phải vào một quán cà phê gần ga, vừa uống cà phê nóng vừa chờ trời tạnh mưa."
      },
      {
        "ja": "すると、隣の席で恋人を待っていたという地元の大学生と話すことになった。その人が雨の日でも楽しめる素敵な美術館を教えてくれたおかげで、忘れられない思い出ができた。",
        "vi": "Thế rồi tôi tình cờ trò chuyện với một bạn sinh viên đại học địa phương đang ngồi chờ người yêu ở bàn bên cạnh. Nhờ bạn ấy chỉ cho một bảo tàng mỹ thuật tuyệt đẹp có thể thưởng thức ngay cả ngày mưa mà tôi đã có kỷ niệm khó quên."
      }
    ],
    "vocabNotes": [
      {
        "word": "せっかく",
        "reading": "せっかく",
        "meaning": "Mất công, hiếm có dịp"
      },
      {
        "word": "しかたなく",
        "reading": "しかたなく",
        "meaning": "Đành phải, bất đắc dĩ"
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
        "promptVi": "Đối với người viết, chuyến du lịch Kyoto đã trở nên như thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "雨でどこにも行けず、つまらない旅行になった",
            "vi": "Mưa không đi đâu được nên thành chuyến đi nhàm chán"
          },
          {
            "label": "2",
            "ja": "お寺をたくさん見ることができた",
            "vi": "Đã tham quan được rất nhiều ngôi chùa"
          },
          {
            "label": "3",
            "ja": "地元の人の親切のおかげで素敵な思い出になった",
            "vi": "Nhờ sự tử tế của người địa phương nên thành kỷ niệm đáng nhớ"
          },
          {
            "label": "4",
            "ja": "喫茶店で一日中ずっと過ごした",
            "vi": "Ở trong quán cà phê suốt cả ngày"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Nhờ bạn sinh viên địa phương giới thiệu bảo tàng mỹ thuật đẹp, người viết đã có kỷ niệm không thể quên (đáp án 3). (Đã sửa lỗi bản gốc お待ちにいっていない → お寺に行っていない và 恋人を作っていて → 恋人を待っていて)."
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
        "pattern": "Vますながら",
        "connection": "Vます (bỏ ます) + ながら",
        "meaningVi": "Vừa làm A vừa làm B",
        "usageInText": "熱いコーヒーを飲みながら"
      },
      {
        "pattern": "～おかげで",
        "connection": "V/A/naな/Nの + おかげで",
        "meaningVi": "Nhờ có... (dẫn đến kết quả tốt)",
        "usageInText": "美術館を教えてくれたおかげで"
      }
    ]
  },
  {
    "id": "dokkai_n3c_03",
    "tier": "N3C",
    "code": "N3C - Bài 3",
    "type": "中文 (Học ngoại ngữ)",
    "titleJa": "声に出して読むことの大切さ",
    "titleVi": "Tầm quan trọng của việc đọc thành tiếng khi học ngoại ngữ",
    "paragraphs": [
      {
        "ja": "外国語を勉強するとき、単語や文法を目で見て暗記するだけの人が多い。もちろんそれも必要だが、実際に話せるようになるためには、声に出して読む練習、つまり「音読」が非常に効果的だ。",
        "vi": "Khi học ngoại ngữ, nhiều người chỉ nhìn bằng mắt để học thuộc từ vựng và ngữ pháp. Tất nhiên điều đó cũng cần thiết, nhưng để thực sự nói được thì việc luyện đọc thành tiếng — tức là “đọc to (ondoku)” — vô cùng hiệu quả."
      },
      {
        "ja": "声に出して文章を読むと、口の動きだけでなく、自分の耳からも言葉が入ってくる。このように目・口・耳を同時に使うことで、記憶に残りやすくなり、語学の学習にもなるのである。",
        "vi": "Khi đọc thành tiếng một đoạn văn, không chỉ cơ miệng vận động mà ngôn từ còn đi vào qua chính đôi tai của mình. Nhờ sử dụng đồng thời mắt, miệng và tai như vậy, kiến thức dễ đọng lại trong trí nhớ và mang lại hiệu quả thực sự cho việc học ngoại ngữ."
      },
      {
        "ja": "最初はゆっくりでもいいから、毎日10分だけでも続けてみてほしい。1か月もすれば、発音やリズムが驚くほど自然になっていることに気づくだろう。",
        "vi": "Ban đầu chậm cũng được, hãy thử duy trì dù chỉ 10 phút mỗi ngày. Chỉ cần khoảng một tháng thôi, bạn sẽ nhận ra phát âm và nhịp điệu của mình đã trở nên tự nhiên đáng kinh ngạc."
      }
    ],
    "vocabNotes": [
      {
        "word": "暗記する",
        "reading": "あんきする",
        "meaning": "Học thuộc lòng"
      },
      {
        "word": "音読",
        "reading": "おんどく",
        "meaning": "Đọc thành tiếng"
      },
      {
        "word": "効果的",
        "reading": "こうかてき",
        "meaning": "Có hiệu quả"
      },
      {
        "word": "驚くほど",
        "reading": "おどろくほど",
        "meaning": "Đến mức đáng kinh ngạc"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "筆者が「音読」をすすめる理由として、最も適当なものはどれですか。",
        "promptVi": "Đâu là lý do phù hợp nhất khiến tác giả khuyên nên đọc thành tiếng?",
        "options": [
          {
            "label": "1",
            "ja": "単語や文法を覚える必要がなくなるから",
            "vi": "Vì sẽ không cần phải học từ vựng và ngữ pháp nữa"
          },
          {
            "label": "2",
            "ja": "目・口・耳を同時に使うことで記憶に残りやすく自然な話し方が身につくから",
            "vi": "Vì dùng đồng thời mắt-miệng-tai giúp dễ nhớ và hình thành cách nói tự nhiên"
          },
          {
            "label": "3",
            "ja": "1日に何時間も勉強しなくても1日で話せるようになるから",
            "vi": "Vì chỉ cần học 1 ngày là nói được ngay"
          },
          {
            "label": "4",
            "ja": "静かな図書館でも簡単にできるから",
            "vi": "Vì có thể làm dễ dàng ngay trong thư viện yên tĩnh"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 2 và 3 khẳng định đọc to kết hợp mắt–miệng–tai giúp nhớ lâu, phát âm và nhịp điệu tự nhiên hơn (đáp án 2). (Đã sửa lỗi bản gốc 語学の学習にもある → 語学の学習にもなる)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～だけでなく～も",
        "connection": "N / Thể thông thường + だけでなく",
        "meaningVi": "Không những... mà còn...",
        "usageInText": "口の動きだけでなく、自分の耳からも"
      },
      {
        "pattern": "～ことで",
        "connection": "Vる / Vた + ことで",
        "meaningVi": "Bằng cách..., nhờ việc...",
        "usageInText": "目・口・耳を同時に使うことで"
      },
      {
        "pattern": "Vてみてほしい",
        "connection": "Vて + みてほしい",
        "meaningVi": "Mong bạn hãy thử làm...",
        "usageInText": "毎日10分だけでも続けてみてほしい"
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
