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

export const INITIAL_TOPIC_VOCAB = [];
