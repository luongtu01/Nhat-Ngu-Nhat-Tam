export const DEFAULT_VOCAB_TOPICS = [
  {
    id: 'topic_daily',
    name: 'Giao tiếp & Đời sống Nhật Bản',
    description: 'Từ vựng giao tiếp thường ngày, ứng xử và sinh hoạt tại Nhật',
    icon: '💬',
    colorKey: 'rose',
    isSystem: true
  },
  {
    id: 'topic_jlpt_basic',
    name: 'JLPT N5 – N4 Nền tảng',
    description: 'Từ vựng cơ bản theo giáo trình Minna no Nihongo I & II',
    icon: '🌱',
    colorKey: 'emerald',
    isSystem: true
  },
  {
    id: 'topic_jlpt_advanced',
    name: 'JLPT N3 – N2 Công sở & Học thuật',
    description: 'Từ vựng trọng tâm cho lớp N3, N2 và môi trường làm việc tại Nhật',
    icon: '📘',
    colorKey: 'indigo',
    isSystem: true
  },
  {
    id: 'topic_kaigo',
    name: 'Chuyên ngành 介護福祉士',
    description: 'Thuật ngữ điều dưỡng, chăm sóc y tế và sa sút trí tuệ',
    icon: '🩺',
    colorKey: 'teal',
    isSystem: true
  },
  {
    id: 'topic_shakai',
    name: 'Chuyên ngành 社会福祉士',
    description: 'Thuật ngữ công tác xã hội, pháp luật và bảo vệ quyền lợi',
    icon: '⚖️',
    colorKey: 'amber',
    isSystem: true
  }
];

export const TOPIC_COLOR_STYLES = {
  rose: {
    card: 'border-rose-200 hover:border-rose-400 bg-white',
    badge: 'bg-rose-50 text-rose-700',
    header: 'from-rose-600 to-pink-600',
    dot: 'bg-rose-500'
  },
  emerald: {
    card: 'border-emerald-200 hover:border-emerald-400 bg-white',
    badge: 'bg-emerald-50 text-emerald-700',
    header: 'from-emerald-600 to-green-600',
    dot: 'bg-emerald-500'
  },
  indigo: {
    card: 'border-indigo-200 hover:border-indigo-400 bg-white',
    badge: 'bg-indigo-50 text-indigo-700',
    header: 'from-indigo-600 to-blue-600',
    dot: 'bg-indigo-500'
  },
  teal: {
    card: 'border-teal-200 hover:border-teal-400 bg-white',
    badge: 'bg-teal-50 text-teal-700',
    header: 'from-teal-600 to-cyan-600',
    dot: 'bg-teal-500'
  },
  amber: {
    card: 'border-amber-200 hover:border-amber-400 bg-white',
    badge: 'bg-amber-50 text-amber-800',
    header: 'from-amber-600 to-orange-600',
    dot: 'bg-amber-500'
  },
  purple: {
    card: 'border-purple-200 hover:border-purple-400 bg-white',
    badge: 'bg-purple-50 text-purple-700',
    header: 'from-purple-600 to-fuchsia-600',
    dot: 'bg-purple-500'
  }
};

export const INITIAL_TOPIC_VOCAB = [
  { id: 'v1', topicId: 'topic_daily', word: '思いやり', reading: 'おもいやり', meaning: 'Sự quan tâm, thấu hiểu, lòng trắc ẩn', level: 'N3', example: 'お年寄りに対する思いやりが大切です。' },
  { id: 'v2', topicId: 'topic_daily', word: 'お世話になる', reading: 'おせわになる', meaning: 'Nhận được sự giúp đỡ, chăm sóc', level: 'N4', example: 'いつもお世話になっております。' },
  { id: 'v3', topicId: 'topic_jlpt_basic', word: '準備する', reading: 'じゅんびする', meaning: 'Chuẩn bị', level: 'N4', example: '授業の前にノートを準備しておきます。' },
  { id: 'v4', topicId: 'topic_jlpt_basic', word: '習慣', reading: 'しゅうかん', meaning: 'Thói quen, tập quán', level: 'N4', example: '毎日日本語を勉強する習慣をつけたい。' },
  { id: 'v5', topicId: 'topic_jlpt_advanced', word: '把握する', reading: 'はあくする', meaning: 'Nắm bắt, hiểu rõ tình hình', level: 'N2', example: '利用者の生活状況を正確に把握する。' },
  { id: 'v6', topicId: 'topic_jlpt_advanced', word: '改善', reading: 'かいぜん', meaning: 'Cải thiện, đổi mới cho tốt hơn', level: 'N2', example: '業務の効率を改善するために話し合う。' },
  { id: 'v7', topicId: 'topic_kaigo', word: '誤嚥性肺炎', reading: 'ごえんせいはいえん', meaning: 'Viêm phổi do sặc / hít nhầm', level: '介護', example: '食後の口腔ケアは誤嚥性肺炎の予防に効果的です。' },
  { id: 'v8', topicId: 'topic_kaigo', word: '脱健着患', reading: 'だっけんちゃっかん', meaning: 'Cởi bên lành trước, mặc bên liệt trước', level: '介護', example: '片麻痺の方の更衣介護は脱健着患が基本です。' },
  { id: 'v9', topicId: 'topic_shakai', word: '権利擁護', reading: 'けんりようご', meaning: 'Bảo vệ quyền lợi (Advocacy)', level: '福祉', example: '判断能力が低下した高齢者の権利擁護を支援する。' },
  { id: 'v10', topicId: 'topic_shakai', word: '成年後見制度', reading: 'せいねんこうけんせいど', meaning: 'Chế độ giám hộ người trưởng thành', level: '福祉', example: '成年後見制度は家庭裁判所が関与する法制度です。' }
];
