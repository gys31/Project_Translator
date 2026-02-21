/**
 * 实时语音翻译为英语
 * Step 1: 语音识别 (Web Speech API)
 * Step 2: 翻译为英语 (MyMemory 免费 API)
 */

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusEl = document.getElementById('status');
const originalTextEl = document.getElementById('originalText');
const translatedTextEl = document.getElementById('translatedText');

// 检测浏览器是否支持语音识别
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;

function setStatus(message, type = '') {
  statusEl.textContent = message;
  statusEl.className = 'status' + (type ? ` ${type}` : '');
}

function appendOriginal(text) {
  if (!text.trim()) return;
  const existing = originalTextEl.textContent.trim();
  originalTextEl.textContent = existing ? `${existing}\n${text}` : text;
}

function appendTranslated(text) {
  if (!text.trim()) return;
  const existing = translatedTextEl.textContent.trim();
  translatedTextEl.textContent = existing ? `${existing}\n${text}` : text;
}

/**
 * 调用免费翻译 API 将文本翻译为英语
 * 使用 MyMemory API（无需 key，有请求限制）
 */
async function translateToEnglish(sourceText) {
  const lang = detectLanguage(sourceText);
  if (lang === 'en') {
    appendTranslated(sourceText);
    return;
  }
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText)}&langpair=${lang}|en`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.responseStatus === 200 && data.responseData?.translatedText) {
      appendTranslated(data.responseData.translatedText);
    } else {
      appendTranslated('[Translation failed]');
    }
  } catch (err) {
    console.error('Translation error:', err);
    appendTranslated('[Network error]');
  }
}

/**
 * 简单检测：若主要为 ASCII 则视为英文，否则视为中文
 * 可扩展为其他语言
 */
function detectLanguage(text) {
  const asciiRatio = (text.match(/[\x00-\x7F]/g) || []).length / Math.max(text.length, 1);
  return asciiRatio > 0.5 ? 'en' : 'zh-CN';
}

function startListening() {
  if (!SpeechRecognition) {
    setStatus('您的浏览器不支持语音识别，请使用 Chrome 或 Edge。', 'error');
    return;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  // 不固定语言，让浏览器自动检测（说中文、英文等均可）
  recognition.lang = 'zh-CN';

  recognition.onstart = () => {
    isListening = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    setStatus('正在聆听… 请说话', 'listening');
  };

  recognition.onend = () => {
    if (isListening) {
      recognition.start();
    }
  };

  recognition.onerror = (e) => {
    if (e.error === 'not-allowed') {
      setStatus('请允许使用麦克风权限', 'error');
      stopListening();
    } else {
      setStatus(`识别错误: ${e.error}`, 'error');
    }
  };

  recognition.onresult = (e) => {
    const last = e.results.length - 1;
    const result = e.results[last];
    const text = result[0].transcript;
    if (!result.isFinal) return;
    if (!text.trim()) return;
    appendOriginal(text);
    translateToEnglish(text);
  };

  try {
    recognition.start();
  } catch (err) {
    setStatus('无法启动麦克风: ' + err.message, 'error');
  }
}

function stopListening() {
  isListening = false;
  if (recognition) {
    recognition.stop();
    recognition = null;
  }
  startBtn.disabled = false;
  stopBtn.disabled = true;
  setStatus('已停止聆听');
}

startBtn.addEventListener('click', startListening);
stopBtn.addEventListener('click', stopListening);
