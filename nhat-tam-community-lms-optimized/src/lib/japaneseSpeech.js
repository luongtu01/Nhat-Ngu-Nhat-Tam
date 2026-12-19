import { useState, useEffect, useCallback } from 'react';

// =============================================================================
// PHÁT ÂM TIẾNG NHẬT LAI (MP3 ƯU TIÊN + DỰ PHÒNG WEB SPEECH API MƯỢT MÀ)
// - Chỉ giữ lại giọng nữ tiếng Nhật tự nhiên (loại bỏ hoàn toàn giọng nam)
// - Tối ưu riêng cho iOS Safari, Android Chrome/WebView và PC (Chrome/Edge/Safari)
// - Tái sử dụng 1 HTMLAudioElement duy nhất để giữ mở khóa âm thanh trên iOS
// =============================================================================

const PREFERRED_FEMALE_VOICE_HINTS = [
  'nanami',        // Microsoft Edge / Windows Neural Female
  'kyoko',         // macOS / iOS Siri Female
  'o-ren',         // iOS Enhanced Female
  'haruka',        // Microsoft Windows Female
  'ayumi',         // Microsoft Windows Female
  'sayaka',        // Microsoft Windows Female
  'google 日本語', // Chrome Desktop / Android Female
  'google japanese',
  'mizuki',
  'mayu',
  'shiori',
  'female',
  'woman'
];

const EXCLUDED_MALE_VOICE_HINTS = [
  'otoya', 'ichiro', 'keita', 'hattori', 'takumi', 'daichi', 'naoki',
  'male', 'man', 'shinji', 'kenji'
];

const SPEECH_RATE_STORAGE_KEY = 'nt_speech_rate_v1';
const SPEECH_RATE_SYNC_EVENT = 'nt_speech_rate_change';
const FAILED_URL_TTL_MS = 10 * 60 * 1000;
const MP3_LOAD_TIMEOUT_MS = 2200;

let cachedVoices = [];
let sharedAudio = null;
let activeUtterance = null;
let pendingSpeakTimer = null;
let watchdogTimer = null;
let activeMp3Timeout = null;
let activeSessionId = 0;
let activeCleanup = null;
const failedAudioUrls = new Map();

function readViteEnv(getter) {
  try {
    const val = getter();
    return typeof val === 'string' ? val.trim() : '';
  } catch {
    return '';
  }
}

function getTtsAudioBaseUrl() {
  const raw = readViteEnv(() => import.meta.env.VITE_TTS_AUDIO_BASE_URL);
  return raw ? raw.replace(/\/+$/, '') : '';
}

function getTtsApiEndpoint() {
  const raw = readViteEnv(() => import.meta.env.VITE_TTS_API_ENDPOINT);
  return raw ? raw.replace(/\/+$/, '') : '';
}

function isIOSDevice() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && Number(navigator.maxTouchPoints || 0) > 1)
  );
}

function isAndroidDevice() {
  if (typeof navigator === 'undefined') return false;
  return /Android/i.test(navigator.userAgent || '');
}

function refreshVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length > 0) cachedVoices = list;
  } catch {
    // Bỏ qua nếu trình duyệt chặn
  }
  return cachedVoices;
}

/**
 * Nạp trước danh sách giọng nữ tiếng Nhật & khởi tạo trình phát Audio dùng chung
 * (gọi khi mở mục Học cùng Nhất Tâm để tránh lần bấm đầu bị trễ hoặc rỗng giọng).
 */
export function preloadJapaneseSpeech() {
  refreshVoices();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    } catch {
      // Bỏ qua
    }
  }
}

if (typeof window !== 'undefined') {
  preloadJapaneseSpeech();
}

function getSharedAudio() {
  if (typeof Audio === 'undefined') return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
  }
  return sharedAudio;
}

function pickJapaneseFemaleVoice() {
  const voices = refreshVoices();
  const jpVoices = voices.filter((v) => /ja[-_]?jp|^ja$/i.test(v.lang || ''));
  if (jpVoices.length === 0) return null;

  const femaleCandidates = jpVoices.filter((v) => {
    const meta = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
    return !EXCLUDED_MALE_VOICE_HINTS.some((h) => meta.includes(h));
  });
  const pool = femaleCandidates.length > 0 ? femaleCandidates : jpVoices;

  for (const hint of PREFERRED_FEMALE_VOICE_HINTS) {
    const matched = pool.find((v) => {
      const meta = `${v.name || ''} ${v.voiceURI || ''}`.toLowerCase();
      return meta.includes(hint);
    });
    if (matched) return matched;
  }

  return pool[0];
}

function normalizeRateValue(val) {
  const num = Number(val);
  return num === 0.8 ? 0.8 : 1.0;
}

export function loadSpeechRate(defaultVal = 1.0) {
  try {
    if (typeof localStorage === 'undefined') return normalizeRateValue(defaultVal);
    const raw = localStorage.getItem(SPEECH_RATE_STORAGE_KEY);
    if (!raw) return normalizeRateValue(defaultVal);
    return normalizeRateValue(raw);
  } catch {
    return normalizeRateValue(defaultVal);
  }
}

export function saveSpeechRate(val) {
  const next = normalizeRateValue(val);
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SPEECH_RATE_STORAGE_KEY, String(next));
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(SPEECH_RATE_SYNC_EVENT, { detail: next }));
    }
  } catch {
    // Bỏ qua lỗi storage
  }
  return next;
}

export function useSpeechRate(defaultVal = 1.0) {
  const [rate, setRate] = useState(() => loadSpeechRate(defaultVal));

  useEffect(() => {
    const onSync = (e) => {
      setRate(normalizeRateValue(e?.detail ?? loadSpeechRate(defaultVal)));
    };
    const onStorage = (e) => {
      if (e.key === SPEECH_RATE_STORAGE_KEY) {
        setRate(loadSpeechRate(defaultVal));
      }
    };
    window.addEventListener(SPEECH_RATE_SYNC_EVENT, onSync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(SPEECH_RATE_SYNC_EVENT, onSync);
      window.removeEventListener('storage', onStorage);
    };
  }, [defaultVal]);

  const updateRate = useCallback((nextVal) => {
    const normalized = saveSpeechRate(nextVal);
    setRate(normalized);
  }, []);

  return [rate, updateRate];
}

function isPureKanaString(str) {
  return Boolean(str) && /^[ぁ-んァ-ヶー・\s]+$/.test(str);
}

/**
 * Làm sạch 1 phân đoạn phát âm mà KHÔNG làm mất tiền tố/từ tùy chọn trong ngoặc
 * như (お)ちゃわん, (アルミ)ホイル, ゆのみ(ちゃわん), 開店(する), (な).
 * Chỉ xóa chú thích giải nghĩa (chứa chữ Latin, dấu ・ dài như （足し算・引き算...）).
 */
export function cleanSingleSegment(raw) {
  return String(raw || '')
    .split(/[／/]/)[0]
    // Xóa ngoặc chú thích giải nghĩa dài (chứa dấu ・ hoặc ký tự tiếng Anh/Việt)
    .replace(/[（(][^）)]*[・、A-Za-zÀ-ỹĐđ][^）)]*[）)]/g, '')
    // Các ngoặc phát âm ngắn còn lại (VD: (お), (アルミ), (する), (を), (ちゃわん)): CHỈ bỏ dấu ngoặc, giữ nguyên chữ!
    .replace(/[()（）]/g, '')
    // Bỏ ký hiệu ngữ pháp / dấu câu không cần đọc
    .replace(/[〜～・※\[\]【】「」『』？?]/g, '')
    .replace(/\s+/g, '')
    .trim();
}

/**
 * Chuẩn hóa văn bản tiếng Nhật dùng để phát âm:
 * Ưu tiên audioText sạch -> reading thuần Kana -> word đã bỏ ngoặc thừa.
 */
export function normalizeJapaneseSpeechText(word, reading = '', audioText = '') {
  const explicitAudio = cleanSingleSegment(audioText);
  if (isPureKanaString(explicitAudio)) {
    return explicitAudio;
  }

  const rawReading = String(reading || '').trim();
  const cleanedReading = cleanSingleSegment(rawReading);
  if (isPureKanaString(cleanedReading)) {
    // Nếu word gốc là động từ "(する)" nhưng reading chưa có する thì tự nối する
    const rawWord = String(word || '');
    if (/[（(]する[)）]/.test(rawWord) && !cleanedReading.endsWith('する')) {
      return `${cleanedReading}する`;
    }
    return cleanedReading;
  }

  const cleanedWord = cleanSingleSegment(word);
  return cleanedWord || cleanedReading || explicitAudio;
}

/**
 * Tách cặp phát âm chính / phụ (dành cho các từ N3 có dấu ／ như ガスレンジ／ガスコンロ).
 */
export function getSpeechVariants(wordObj) {
  if (!wordObj) return { primary: '', alt: '' };
  const primary = normalizeJapaneseSpeechText(
    wordObj.word,
    wordObj.reading,
    wordObj.audioText
  );

  let alt = '';
  if (wordObj.audioAlt) {
    alt = cleanSingleSegment(wordObj.audioAlt);
  } else {
    const rawRd = String(wordObj.reading || '');
    if (/[／/]/.test(rawRd)) {
      const parts = rawRd.split(/[／/]/).map((p) => cleanSingleSegment(p)).filter(Boolean);
      if (parts.length >= 2 && isPureKanaString(parts[1]) && parts[1] !== primary) {
        alt = parts[1];
      }
    }
  }
  return { primary, alt: alt && alt !== primary ? alt : '' };
}

function clearTimers() {
  if (pendingSpeakTimer) {
    clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
  if (watchdogTimer) {
    clearTimeout(watchdogTimer);
    watchdogTimer = null;
  }
  if (activeMp3Timeout) {
    clearTimeout(activeMp3Timeout);
    activeMp3Timeout = null;
  }
}

function isUrlTemporarilyFailed(url) {
  const failedAt = failedAudioUrls.get(url);
  if (!failedAt) return false;
  if (Date.now() - failedAt > FAILED_URL_TTL_MS) {
    failedAudioUrls.delete(url);
    return false;
  }
  return true;
}

function buildCandidateMp3Urls({ audioUrl = '', id = '', level = '', variant = 'primary', text = '' }) {
  const urls = [];
  const direct = String(audioUrl || '').trim();
  if (direct && variant === 'primary') urls.push(direct);

  const base = getTtsAudioBaseUrl();
  if (base && id) {
    const safeId = encodeURIComponent(String(id).trim());
    const suffix = variant === 'alt' ? '_alt' : '';
    const lvl = String(level || '').trim().toLowerCase();
    if (lvl) {
      urls.push(`${base}/${encodeURIComponent(lvl)}/${safeId}${suffix}.mp3`);
    } else {
      urls.push(`${base}/${safeId}${suffix}.mp3`);
    }
  }

  const endpoint = getTtsApiEndpoint();
  if (endpoint && text) {
    const params = new URLSearchParams({
      text,
      lang: 'ja-JP',
      gender: 'female'
    });
    urls.push(`${endpoint}?${params.toString()}`);
  }

  return [...new Set(urls)].filter((u) => u && !isUrlTemporarilyFailed(u));
}

/**
 * Dừng toàn bộ phát âm hiện tại (cả MP3 lẫn Web Speech API) và dọn timer.
 */
export function stopJapaneseSpeech() {
  activeSessionId += 1;
  clearTimers();
  activeUtterance = null;
  if (typeof activeCleanup === 'function') {
    const fn = activeCleanup;
    activeCleanup = null;
    try {
      fn();
    } catch {
      // Bỏ qua
    }
  }
  if (sharedAudio) {
    try {
      sharedAudio.onplaying = null;
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
      // Bỏ qua
    }
  }
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    }
  } catch {
    // Bỏ qua
  }
}

function speakViaWebSpeech(cleanText, { rate = 1.0, sessionId, onStart, onEnd } = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (typeof onEnd === 'function') onEnd();
    return false;
  }

  const synth = window.speechSynthesis;
  const ios = isIOSDevice();
  const android = isAndroidDevice();
  const targetRate = normalizeRateValue(rate) === 0.8 ? 0.78 : 0.94;
  let ended = false;

  const finish = () => {
    if (ended || sessionId !== activeSessionId) return;
    ended = true;
    clearTimers();
    activeUtterance = null;
    activeCleanup = null;
    if (typeof onEnd === 'function') onEnd();
  };

  const runSpeak = () => {
    if (sessionId !== activeSessionId) return;
    try {
      if (synth.paused) {
        synth.resume();
      }
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'ja-JP';
      const femaleVoice = pickJapaneseFemaleVoice();
      if (femaleVoice) {
        utter.voice = femaleVoice;
      }
      utter.pitch = 1.0;
      utter.rate = targetRate;
      utter.volume = 1.0;

      utter.onstart = () => {
        if (sessionId !== activeSessionId) return;
        if (typeof onStart === 'function') onStart();
      };
      utter.onend = finish;
      utter.onerror = finish;

      activeUtterance = utter;
      activeCleanup = () => {
        ended = true;
      };

      // Chốt bảo vệ tránh nút loa treo mãi trên một số WebView Android khi onend không bắn
      const maxMs = Math.max(2600, cleanText.length * 420 + (targetRate < 0.85 ? 800 : 0));
      watchdogTimer = setTimeout(finish, maxMs);

      synth.speak(utter);
    } catch {
      finish();
    }
  };

  try {
    const busy = synth.speaking || synth.pending;
    if (ios) {
      // Trên iOS/iPadOS Safari: tuyệt đối gọi speak() đồng bộ để không mất quyền user gesture!
      if (busy) synth.cancel();
      runSpeak();
    } else if (busy) {
      synth.cancel();
      // Đệm nhẹ trên PC/Android khi cắt ngang câu cũ để tránh nuốt âm đầu
      pendingSpeakTimer = setTimeout(() => {
        pendingSpeakTimer = null;
        runSpeak();
      }, android ? 35 : 50);
    } else {
      runSpeak();
    }
    return true;
  } catch {
    finish();
    return false;
  }
}

function tryPlayMp3Chain(urls, { rate = 1.0, sessionId, onStart, onEnd, onAllFailed }) {
  if (!urls || urls.length === 0 || sessionId !== activeSessionId) {
    onAllFailed();
    return;
  }
  const audio = getSharedAudio();
  if (!audio) {
    onAllFailed();
    return;
  }

  const [currentUrl, ...restUrls] = urls;
  let settled = false;

  const fallbackNext = (markFailed = true) => {
    if (settled || sessionId !== activeSessionId) return;
    settled = true;
    if (activeMp3Timeout) {
      clearTimeout(activeMp3Timeout);
      activeMp3Timeout = null;
    }
    audio.onplaying = null;
    audio.onended = null;
    audio.onerror = null;
    if (markFailed) failedAudioUrls.set(currentUrl, Date.now());
    tryPlayMp3Chain(restUrls, { rate, sessionId, onStart, onEnd, onAllFailed });
  };

  try {
    audio.pause();
    audio.src = currentUrl;
    audio.playbackRate = normalizeRateValue(rate);
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;

    activeMp3Timeout = setTimeout(() => fallbackNext(true), MP3_LOAD_TIMEOUT_MS);

    audio.onplaying = () => {
      if (sessionId !== activeSessionId) {
        audio.pause();
        return;
      }
      if (activeMp3Timeout) {
        clearTimeout(activeMp3Timeout);
        activeMp3Timeout = null;
      }
      if (typeof onStart === 'function') onStart();
    };
    audio.onended = () => {
      if (settled || sessionId !== activeSessionId) return;
      settled = true;
      clearTimers();
      activeCleanup = null;
      if (typeof onEnd === 'function') onEnd();
    };
    audio.onerror = () => fallbackNext(true);

    activeCleanup = () => {
      settled = true;
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => fallbackNext(true));
    }
  } catch {
    fallbackNext(true);
  }
}

/**
 * Phát âm tiếng Nhật theo mô hình MP3 ưu tiên + dự phòng Web Speech API mượt mà.
 * - Khi chưa cấu hình URL MP3, gọi thẳng Web Speech API đồng bộ (tối ưu nhất cho iOS Safari!).
 */
export function speakJapaneseWord(text, options = {}) {
  const cleanText = String(text || '').trim();
  if (!cleanText) return false;

  const {
    audioUrl = '',
    id = '',
    level = '',
    variant = 'primary',
    rate = loadSpeechRate(1.0),
    onStart,
    onEnd
  } = options || {};

  const canWebSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const candidateUrls = buildCandidateMp3Urls({
    audioUrl,
    id,
    level,
    variant,
    text: cleanText
  });

  if (candidateUrls.length === 0 && !canWebSpeech) {
    return false;
  }

  stopJapaneseSpeech();
  const sessionId = activeSessionId;

  // Khi có sẵn MP3/TTS endpoint -> ưu tiên phát MP3 trước, lỗi sẽ tự động chuyển về giọng nữ Web Speech API
  if (candidateUrls.length > 0) {
    if (typeof onStart === 'function') onStart();
    tryPlayMp3Chain(candidateUrls, {
      rate,
      sessionId,
      onStart,
      onEnd,
      onAllFailed: () => {
        if (sessionId !== activeSessionId) return;
        speakViaWebSpeech(cleanText, { rate, sessionId, onStart, onEnd });
      }
    });
    return true;
  }

  // Mặc định không có URL MP3 -> gọi thẳng Web Speech API đồng bộ (không trễ user gesture trên iOS)
  return speakViaWebSpeech(cleanText, { rate, sessionId, onStart, onEnd });
}
