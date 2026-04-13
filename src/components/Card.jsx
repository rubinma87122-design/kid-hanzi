import { useState } from 'react'
import { speak } from '../data/hanziData'
import './Card.css'

const Card = ({ data, onNext }) => {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleCardClick = () => {
    setIsFlipped(!isFlipped)
    speak(data.char)
  }

  const handleNext = () => {
    setIsFlipped(false)
    onNext()
  }

  return (
    <div className="card-container">
      <div className={`card ${isFlipped ? 'flipped' : ''}`} onClick={handleCardClick}>
        <div className="card-inner">
          <div className="card-front">
            <div className="emoji">{data.emoji}</div>
            <div className="char">{data.char}</div>
            <div className="hint">点击翻卡片</div>
          </div>
          <div className="card-back">
            <div className="char-large">{data.char}</div>
            <div className="pinyin">{data.pinyin}</div>
            <div className="meaning">{data.meaning}</div>
            <div className="hint">点击返回</div>
          </div>
        </div>
      </div>
      <button className="next-btn" onClick={handleNext}>
        下一个 ➜
      </button>
    </div>
  )
}

export default Card
