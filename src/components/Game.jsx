import { useState, useEffect } from 'react'
import { hanziData, speak } from '../data/hanziData'
import './Game.css'

const Game = () => {
  const [currentRound, setCurrentRound] = useState(0)
  const [targetHanzi, setTargetHanzi] = useState(null)
  const [options, setOptions] = useState([])
  const [showResult, setShowResult] = useState(null)
  const [score, setScore] = useState(0)
  const [congrats, setCongrats] = useState(false)

  // 开始新回合
  const startRound = () => {
    setShowResult(null)
    setCongrats(false)

    // 随机选择目标汉字
    const randomIndex = Math.floor(Math.random() * hanziData.length)
    const target = hanziData[randomIndex]

    // 生成错误选项
    const otherHanzi = hanziData.filter((_, i) => i !== randomIndex)
    const shuffled = otherHanzi.sort(() => Math.random() - 0.5).slice(0, 3)

    // 合并并打乱选项
    const allOptions = [target, ...shuffled].sort(() => Math.random() - 0.5)

    setTargetHanzi(target)
    setOptions(allOptions)
    speak(target.char) // 读出目标汉字
  }

  useEffect(() => {
    startRound()
  }, [currentRound])

  const handleOptionClick = (option) => {
    if (showResult) return

    if (option.char === targetHanzi.char) {
      // 正确
      setShowResult('correct')
      setScore(score + 10)
      speak('真棒！答对了！')
      setCongrats(true)

      // 3秒后下一关
      setTimeout(() => {
        setCurrentRound(currentRound + 1)
      }, 2000)
    } else {
      // 错误
      setShowResult('wrong')
      speak('再试一次')
    }
  }

  const handleReplay = () => {
    if (targetHanzi) {
      speak(targetHanzi.char)
    }
  }

  return (
    <div className="game-container">
      <div className="game-header">
        <div className="score-board">
          <span className="score-label">得分</span>
          <span className="score-value">{score}</span>
        </div>
        <div className="round-info">
          <span className="round-label">第 {currentRound + 1} 关</span>
        </div>
      </div>

      <div className="question-area">
        <div className="question-text">请选择正确的汉字：</div>
        <div className="target-emoji">{targetHanzi?.emoji}</div>
        <button className="replay-btn" onClick={handleReplay} title="再听一遍">
          🔊 再听一遍
        </button>
      </div>

      <div className="options-grid">
        {options.map((option, index) => {
          let className = 'option-card'
          if (showResult === 'correct' && option.char === targetHanzi.char) {
            className += ' correct'
          } else if (showResult === 'wrong' && option.char !== targetHanzi.char) {
            className += ' wrong'
          }

          return (
            <button
              key={index}
              className={className}
              onClick={() => handleOptionClick(option)}
            >
              <span className="option-char">{option.char}</span>
            </button>
          )
        })}
      </div>

      {congrats && (
        <div className="congrats-animation">
          🎉 太棒了！ 🎉
        </div>
      )}
    </div>
  )
}

export default Game
