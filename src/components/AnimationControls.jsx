import '../styles/animations.css'

const AnimationControls = ({ isAnimating, onStart, onStop, onToggle }) => {
  return (
    <div className="animation-controls">
      <div className="control-buttons">
        <button
          className="control-btn start-btn"
          onClick={onStart}
          disabled={isAnimating}
        >
          ▶️ 시작
        </button>
        <button
          className="control-btn stop-btn"
          onClick={onStop}
          disabled={!isAnimating}
        >
          ⏹️ 정지
        </button>
        <button
          className="control-btn toggle-btn"
          onClick={onToggle}
        >
          {isAnimating ? '⏸️ 일시정지' : '🎵 재생'}
        </button>
      </div>
      <div className="animation-status">
        <span className={`status-indicator ${isAnimating ? 'active' : 'inactive'}`}>
          {isAnimating ? '🎭 춤추는 중...' : '😴 쉬는 중...'}
        </span>
      </div>
    </div>
  )
}

export default AnimationControls