import React, { useState } from 'react'
import { Chess, Square } from 'chess.js'
import { Chessboard } from 'react-chessboard'
import { useGameStore } from '../store/gameStore'

interface RetryPanelProps {
  onClose: () => void
  onSuccess: (move: string) => void
}

const RetryPanel: React.FC<RetryPanelProps> = ({ onClose, onSuccess }) => {
  const { game, analysis, currentMoveIndex } = useGameStore()
  const [retryGame, setRetryGame] = useState<Chess | null>(null)
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null)
  const [attempts, setAttempts] = useState(0)
  const [feedback, setFeedback] = useState<string>('')
  const [showHint, setShowHint] = useState(false)

  React.useEffect(() => {
    if (!game || !analysis || currentMoveIndex === 0) return

    // 创建到当前步骤前一步的局面
    const tempGame = new Chess()
    const moves = analysis.moves.slice(0, currentMoveIndex - 1)
    
    moves.forEach(analyzedMove => {
      try {
        tempGame.move(analyzedMove.move)
      } catch (error) {
        console.error('Invalid move:', analyzedMove.move)
      }
    })

    setRetryGame(tempGame)
  }, [game, analysis, currentMoveIndex])

  if (!retryGame || !analysis || currentMoveIndex === 0) {
    return null
  }

  const currentMove = analysis.moves[currentMoveIndex - 1]
  const bestMove = currentMove.classification.bestMove

  const handleSquareClick = (square: Square) => {
    if (!retryGame) return

    if (selectedSquare) {
      // 尝试走棋
      try {
        const move = retryGame.move({
          from: selectedSquare,
          to: square,
          promotion: 'q' // 默认升后
        })

        if (move) {
          setAttempts(prev => prev + 1)
          
          // 检查是否是最佳走法
          if (move.san === bestMove) {
            setFeedback('太棒了！这就是最佳走法！')
            setTimeout(() => onSuccess(move.san), 1500)
          } else if (currentMove.classification.type === 'blunder' && 
                     !isBlunderMove(move.san)) {
            setFeedback('很好！你避免了严重失误。')
            setTimeout(() => onSuccess(move.san), 1500)
          } else {
            setFeedback(`这个走法不够理想。${getMoveFeedback(move.san)}`)
            // 撤销走法
            retryGame.undo()
          }
        }
        setSelectedSquare(null)
      } catch (error) {
        setSelectedSquare(square)
      }
    } else {
      setSelectedSquare(square)
    }
  }

  const isBlunderMove = (move: string): boolean => {
    // 简单的失误检测逻辑
    return currentMove.move === move
  }

  const getMoveFeedback = (move: string): string => {
    const feedbacks = [
      '试试看能否找到更强的走法。',
      '这个走法可以，但还有更好的选择。',
      '考虑一下对手的威胁。',
      '看看是否有战术机会。'
    ]
    return feedbacks[Math.floor(Math.random() * feedbacks.length)]
  }

  const getHint = (): string => {
    if (!bestMove) return '寻找最强的走法。'
    
    const hints = [
      `最佳走法以 ${bestMove[0]} 开头。`,
      `考虑移动 ${bestMove[0].toUpperCase()} 这个棋子。`,
      '寻找能够改善局面的走法。',
      '注意对手的威胁和你的机会。'
    ]
    return hints[Math.floor(Math.random() * hints.length)]
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-4xl w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">重试这一步</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 棋盘 */}
          <div>
            <div className="w-full max-w-lg mx-auto">
              <Chessboard
                position={retryGame.fen()}
                onSquareClick={handleSquareClick}
                customSquareStyles={{
                  ...(selectedSquare && {
                    [selectedSquare]: { backgroundColor: 'rgba(255, 255, 0, 0.4)' }
                  })
                }}
                arePiecesDraggable={false}
              />
            </div>
          </div>

          {/* 指导面板 */}
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">任务</h3>
              <p className="text-blue-700">
                {currentMove.classification.type === 'blunder' 
                  ? '避免严重失误，找到更好的走法。'
                  : '找到这个局面的最佳走法。'
                }
              </p>
            </div>

            {feedback && (
              <div className={`p-4 rounded-lg ${
                feedback.includes('太棒了') || feedback.includes('很好')
                  ? 'bg-green-50 text-green-700'
                  : 'bg-orange-50 text-orange-700'
              }`}>
                <p>{feedback}</p>
              </div>
            )}

            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">统计</h4>
              <p className="text-sm text-gray-600">尝试次数: {attempts}</p>
            </div>

            {showHint && (
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">提示</h4>
                <p className="text-yellow-700">{getHint()}</p>
              </div>
            )}

            <div className="flex space-x-3">
              <button
                onClick={() => setShowHint(!showHint)}
                className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700"
              >
                {showHint ? '隐藏提示' : '显示提示'}
              </button>
              
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
              >
                跳过
              </button>
            </div>

            {/* 原始走法信息 */}
            <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-400">
              <h4 className="font-semibold text-red-800 mb-2">原始走法</h4>
              <p className="text-red-700 mb-2">
                {currentMove.move} - {currentMove.classification.type}
              </p>
              <p className="text-sm text-red-600">
                {currentMove.classification.explanation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RetryPanel