import { useState, useEffect } from 'react'
import './MathGame.css'

// Web Audio API 音效生成器
const playSound = (type) => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)()
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)

  if (type === 'correct') {
    // 正确音效：欢快的上升音
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime) // C5
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1) // E5
    oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2) // G5
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.4)
  } else if (type === 'wrong') {
    // 错误音效：低沉的下降音
    oscillator.type = 'triangle'
    oscillator.frequency.setValueAtTime(300, audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.3)
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.3)
  } else if (type === 'click') {
    // 点击音效
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.1)
  } else if (type === 'star') {
    // 获得星星音效
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime)
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1)
    oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2)
    oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime + 0.3)
    gainNode.gain.setValueAtTime(0.25, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }
}

// 生成新题目
const generateQuestion = () => {
  const isAddition = Math.random() > 0.5
  let num1, num2, answer

  if (isAddition) {
    // 加法：结果不超过 10
    num1 = Math.floor(Math.random() * 6) + 1 // 1-6
    num2 = Math.floor(Math.random() * (10 - num1)) + 1
    answer = num1 + num2
  } else {
    // 减法：被减数不超过 10，结果为正数
    num1 = Math.floor(Math.random() * 9) + 2 // 2-10
    num2 = Math.floor(Math.random() * (num1 - 1)) + 1
    answer = num1 - num2
  }

  return {
    num1,
    num2,
    operator: isAddition ? '+' : '-',
    answer
  }
}

// 生成选项（包含正确答案）
const generateOptions = (correctAnswer) => {
  const options = [correctAnswer]
  while (options.length < 4) {
    const randomOption = Math.floor(Math.random() * 11) // 0-10
    if (!options.includes(randomOption)) {
      options.push(randomOption)
    }
  }
  // 打乱选项顺序
  return options.sort(() => Math.random() - 0.5)
}

function MathGame() {
  const [question, setQuestion] = useState(null)
  const [options, setOptions] = useState([])
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [stars, setStars] = useState([])
  const [showAnimation, setShowAnimation] = useState(false)
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0)

  useEffect(() => {
    newQuestion()
  }, [])

  const newQuestion = () => {
    const newQ = generateQuestion()
    setQuestion(newQ)
    setOptions(generateOptions(newQ.answer))
    setSelectedAnswer(null)
    setShowAnimation(false)
  }

  const handleAnswer = (answer) => {
    if (selectedAnswer !== null) return // 防止重复点击

    playSound('click')
    setSelectedAnswer(answer)

    if (answer === question.answer) {
      playSound('correct')
      setScore((prev) => prev + 10)
      setShowAnimation(true)
      setConsecutiveCorrect((prev) => prev + 1)

      // 每5题正确获得一颗星
      if ((consecutiveCorrect + 1) % 5 === 0) {
        setTimeout(() => {
          playSound('star')
          setStars((prev) => [...prev, Date.now()])
        }, 500)
      }

      setTimeout(newQuestion, 1500)
    } else {
      playSound('wrong')
      setConsecutiveCorrect(0)
      setTimeout(() => setSelectedAnswer(null), 1500) // 允许重试
    }
  }

  const renderStars = () => {
    return stars.map((_, index) => (
      <span key={index} className="star-animation">
        ⭐
      </span>
    ))
  }

  const renderNumberDisplay = (num) => {
    return Array.from({ length: Math.min(num, 10) }, (_, i) => (
      <span key={i} className="number-dot">
        🌟
      </span>
    ))
  }

  if (!question) return <div>加载中...</div>

  return (
    <div className="math-game">
      {/* 顶部计分板 */}
      <div className="score-board">
        <div className="score-item">
          <span className="score-icon">🏆</span>
          <span className="score-value">{score}</span>
        </div>
        <div className="score-item stars-container">
          {renderStars()}
          {stars.length === 0 && <span className="empty-stars">再答对5题获得星星！</span>}
        </div>
        <div className="score-item">
          <span className="score-icon">🔥</span>
          <span className="score-value">{consecutiveCorrect}</span>
        </div>
      </div>

      {/* 题目区域 */}
      <div className="question-container">
        <div className="number-display">
          {renderNumberDisplay(question.num1)}
        </div>

        <div className="equation">
          <span className="equation-number">{question.num1}</span>
          <span className="equation-operator">{question.operator}</span>
          <span className="equation-number">{question.num2}</span>
          <span className="equation-equals">=</span>
          <span className="equation-question">?</span>
        </div>

        {showAnimation && (
          <div className="celebration">
            <div className="celebration-text">太棒了！</div>
            <div className="confetti">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="confetti-piece" style={{
                  '--delay': `${i * 0.1}s`,
                  '--x': `${Math.cos(i * 0.8) * 100}px`,
                  '--y': `${Math.sin(i * 0.8) * 100}px`,
                  '--color': ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][i % 5]
                }}>
                  {'🎉✨⭐🌟💫'[i % 5]}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 答案选项 */}
      <div className="options-container">
        {options.map((option, index) => (
          <button
            key={option}
            className={`option-button ${
              selectedAnswer === null
                ? ''
                : option === question.answer
                ? 'correct'
                : selectedAnswer === option
                ? 'wrong'
                : ''
            }`}
            onClick={() => handleAnswer(option)}
            disabled={selectedAnswer !== null}
          >
            <span className="option-number">{option}</span>
            {selectedAnswer !== null && option === question.answer && (
              <span className="check-mark">✓</span>
            )}
            {selectedAnswer !== null && selectedAnswer === option && option !== question.answer && (
              <span className="wrong-mark">✗</span>
            )}
          </button>
        ))}
      </div>

      {/* 提示文字 */}
      {selectedAnswer === null && (
        <div className="hint">
          <p>🤔 选一个正确的答案吧！</p>
        </div>
      )}

      {selectedAnswer !== null && selectedAnswer === question.answer && (
        <div className="hint correct-hint">
          <p>🎉 答对了！好厉害！</p>
        </div>
      )}

      {selectedAnswer !== null && selectedAnswer !== question.answer && (
        <div className="hint wrong-hint">
          <p>😅 不对哦，再试试！</p>
        </div>
      )}
    </div>
  )
}

export default MathGame
