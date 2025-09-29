import catSvg from '../assets/images/cat.svg'
import useAnimation from '../hooks/useAnimation'
import AnimationControls from './AnimationControls'
import '../styles/animations.css'

const DancingCat = () => {
  const { isAnimating, toggleAnimation, startAnimation, stopAnimation } = useAnimation(false)

  const handleKeyPress = (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      toggleAnimation()
    }
  }

  return (
    <div className="dancing-cat-container" onKeyDown={handleKeyPress} tabIndex="0">
      <div
        className={`cat-wrapper ${isAnimating ? 'dancing' : ''}`}
        onClick={toggleAnimation}
        role="button"
        tabIndex="0"
        aria-label={isAnimating ? 'Stop dancing cat' : 'Start dancing cat'}
      >
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
      </div>

      <AnimationControls
        isAnimating={isAnimating}
        onStart={startAnimation}
        onStop={stopAnimation}
        onToggle={toggleAnimation}
      />

      <p className="instruction-text">
        🎯 고양이를 클릭하거나 컨트롤 버튼을 사용해보세요! 🐱💃
      </p>
      <p className="keyboard-instruction">
        ⌨️ 스페이스바나 엔터키로도 조작 가능합니다
      </p>
    </div>
  )
}

export default DancingCat