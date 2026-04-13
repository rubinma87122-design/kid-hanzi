// 汉字学习数据 - 包含汉字、拼音、意思和emoji图标
export const hanziData = [
  { char: '人', pinyin: 'rén', meaning: '人物', emoji: '👤' },
  { char: '口', pinyin: 'kǒu', meaning: '嘴巴', emoji: '👄' },
  { char: '手', pinyin: 'shǒu', meaning: '手部', emoji: '👋' },
  { char: '山', pinyin: 'shān', meaning: '高山', emoji: '⛰️' },
  { char: '水', pinyin: 'shuǐ', meaning: '水流', emoji: '💧' },
  { char: '火', pinyin: 'huǒ', meaning: '火焰', emoji: '🔥' },
  { char: '日', pinyin: 'rì', meaning: '太阳', emoji: '☀️' },
  { char: '月', pinyin: 'yuè', meaning: '月亮', emoji: '🌙' },
  { char: '天', pinyin: 'tiān', meaning: '天空', emoji: '🌤️' },
  { char: '地', pinyin: 'dì', meaning: '土地', emoji: '🌍' },
  { char: '树', pinyin: 'shù', meaning: '树木', emoji: '🌳' },
  { char: '花', pinyin: 'huā', meaning: '花朵', emoji: '🌸' },
  { char: '鸟', pinyin: 'niǎo', meaning: '小鸟', emoji: '🐦' },
  { char: '鱼', pinyin: 'yú', meaning: '鱼类', emoji: '🐟' },
  { char: '马', pinyin: 'mǎ', meaning: '马匹', emoji: '🐴' },
  { char: '牛', pinyin: 'niú', meaning: '黄牛', emoji: '🐮' },
  { char: '羊', pinyin: 'yáng', meaning: '绵羊', emoji: '🐑' },
  { char: '猫', pinyin: 'māo', meaning: '猫咪', emoji: '🐱' },
  { char: '狗', pinyin: 'gǒu', meaning: '小狗', emoji: '🐕' },
  { char: '心', pinyin: 'xīn', meaning: '心脏', emoji: '❤️' },
]

// 语音朗读函数
export const speak = (text) => {
  if ('speechSynthesis' in window) {
    // 取消当前正在播放的语音
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.rate = 0.8  // 稍慢一点，适合孩子
    utterance.pitch = 1.2 // 稍高一点，更亲切
    window.speechSynthesis.speak(utterance)
  } else {
    alert('您的浏览器不支持语音朗读')
  }
}
