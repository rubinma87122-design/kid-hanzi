import { useState } from 'react'
import { hanziData } from './data/hanziData'
import Card from './components/Card'
import Game from './components/Game'
import MathGame from './components/MathGame'
import './App.css'

function App() {
  const [mode, setMode] = useState('home') // home | learn | game | math
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % hanziData.length)
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setMode('home')
  }

  if (mode === 'learn') {
    return (
      <div className="app">
        <header className="app-header">
          <button className="back-btn" onClick={handleRestart}>
            ← 返回
          </button>
          <h1 className="app-title">📖 快乐认字</h1>
          <div className="progress">
            {currentIndex + 1} / {hanziData.length}
          </div>
        </header>
        <main className="app-main">
          <Card data={hanziData[currentIndex]} onNext={handleNextCard} />
        </main>
      </div>
    )
  }

  if (mode === 'math') {
    return (
      <div className="app">
        <header className="app-header">
          <button className="back-btn" onClick={handleRestart}>
            ← 返回
          </button>
          <h1 className="app-title">🔢 快乐算术</h1>
        </header>
        <main className="app-main">
          <MathGame />
        </main>
      </div>
    )
  }

  if (mode === 'game') {
    return (
      <div className="app">
        <header className="app-header">
          <button className="back-btn" onClick={handleRestart}>
            ← 返回
          </button>
          <h1 className="app-title">🎮 快乐游戏</h1>
        </header>
        <main className="app-main">
          <Game />
        </main>
      </div>
    )
  }

  return (
    <div className="app home">
      <div className="home-content">
        <div className="logo">
          <span className="logo-emoji">🐣</span>
          <h1 className="home-title">快乐认字</h1>
          <p className="home-subtitle">4岁小朋友的汉字学习伙伴</p>
        </div>

        <div className="mode-buttons">
          <button className="mode-btn learn-btn" onClick={() => setMode('learn')}>
            <span className="mode-icon">📖</span>
            <span className="mode-text">开始学习</span>
            <span className="mode-desc">看图认字</span>
          </button>

          <button className="mode-btn game-btn" onClick={() => setMode('game')}>
            <span className="mode-icon">🎮</span>
            <span className="mode-text">快乐游戏</span>
            <span className="mode-desc">答题闯关</span>
          </button>

          <button className="mode-btn math-btn" onClick={() => setMode('math')}>
            <span className="mode-icon">🔢</span>
            <span className="mode-text">快乐算术</span>
            <span className="mode-desc">加减练习</span>
          </button>
        </div>

        <div className="info">
          <p>🌟 共有 {hanziData.length} 个汉字等你来学！</p>
          <p>🔊 点击卡片可以听到读音哦~</p>
        </div>
      </div>
    </div>
  )
}

export default App
