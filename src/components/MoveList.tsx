import React from 'react'
import { useGameStore } from '../store/gameStore'
import { getClassificationColor, getClassificationText } from '../utils/helpers'

const MoveList: React.FC = () => {
  const { analysis, currentMoveIndex, setCurrentMoveIndex } = useGameStore()

  if (!analysis) return null

  const moves = analysis.moves

  const getMoveNumber = (index: number): string => {
    return `${Math.floor(index / 2) + 1}${index % 2 === 0 ? '.' : '...'}`
  }

  const getClassificationIcon = (type: string): string => {
    const icons: Record<string, string> = {
      brilliant: '!!',
      great: '!',
      best: '',
      excellent: '',
      good: '',
      book: '📖',
      inaccuracy: '?!',
      mistake: '?',
      miss: '?!',
      blunder: '??'
    }
    return icons[type] || ''
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-gray-900">走法记录</h3>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        <div className="p-2">
          {moves.map((move, index) => (
            <div
              key={index}
              onClick={() => setCurrentMoveIndex(index + 1)}
              className={`
                flex items-center justify-between p-2 rounded cursor-pointer hover:bg-gray-50 transition-colors
                ${index + 1 === currentMoveIndex ? 'bg-blue-50 border border-blue-200' : ''}
              `}
            >
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500 w-8">
                  {getMoveNumber(index)}
                </span>
                <span className="font-mono font-semibold">
                  {move.move}
                </span>
                {getClassificationIcon(move.classification.type) && (
                  <span 
                    className="text-xs font-bold"
                    style={{ color: getClassificationColor(move.classification.type) }}
                  >
                    {getClassificationIcon(move.classification.type)}
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-2">
                {/* 评估值 */}
                <span className={`text-xs font-mono ${
                  move.evaluation > 0.5 ? 'text-green-600' :
                  move.evaluation < -0.5 ? 'text-red-600' :
                  'text-gray-600'
                }`}>
                  {move.evaluation > 0 ? '+' : ''}{move.evaluation.toFixed(1)}
                </span>

                {/* 走法分类标记 */}
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: getClassificationColor(move.classification.type) }}
                  title={getClassificationText(move.classification.type)}
                />

                {/* 关键步标记 */}
                {move.isKeyMove && (
                  <span className="text-yellow-500 text-xs">⭐</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MoveList