import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export const useKeyboardShortcuts = () => {
  const { 
    analysis, 
    currentMoveIndex, 
    setCurrentMoveIndex, 
    nextKeyMove, 
    previousKeyMove 
  } = useGameStore()

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // 如果用户正在输入框中输入，不处理快捷键
      if (event.target instanceof HTMLInputElement || 
          event.target instanceof HTMLTextAreaElement ||
          event.target instanceof HTMLSelectElement) {
        return
      }

      if (!analysis) return

      const totalMoves = analysis.moves.length

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault()
          if (event.shiftKey) {
            // Shift + 左箭头：上一个关键步
            previousKeyMove()
          } else {
            // 左箭头：上一步
            setCurrentMoveIndex(Math.max(0, currentMoveIndex - 1))
          }
          break

        case 'ArrowRight':
          event.preventDefault()
          if (event.shiftKey) {
            // Shift + 右箭头：下一个关键步
            nextKeyMove()
          } else {
            // 右箭头：下一步
            setCurrentMoveIndex(Math.min(totalMoves, currentMoveIndex + 1))
          }
          break

        case 'Home':
          event.preventDefault()
          // Home：回到开始
          setCurrentMoveIndex(0)
          break

        case 'End':
          event.preventDefault()
          // End：到结尾
          setCurrentMoveIndex(totalMoves)
          break

        case ' ':
          event.preventDefault()
          // 空格：下一步
          setCurrentMoveIndex(Math.min(totalMoves, currentMoveIndex + 1))
          break

        case 'Backspace':
          event.preventDefault()
          // 退格：上一步
          setCurrentMoveIndex(Math.max(0, currentMoveIndex - 1))
          break

        default:
          break
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [analysis, currentMoveIndex, setCurrentMoveIndex, nextKeyMove, previousKeyMove])
}

export default useKeyboardShortcuts