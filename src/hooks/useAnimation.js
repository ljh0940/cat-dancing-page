import { useState, useCallback } from 'react'

const useAnimation = (initialState = false) => {
  const [isAnimating, setIsAnimating] = useState(initialState)

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev)
  }, [])

  const startAnimation = useCallback(() => {
    setIsAnimating(true)
  }, [])

  const stopAnimation = useCallback(() => {
    setIsAnimating(false)
  }, [])

  return {
    isAnimating,
    toggleAnimation,
    startAnimation,
    stopAnimation
  }
}

export default useAnimation