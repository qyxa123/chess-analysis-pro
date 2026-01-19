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

  // 按对分组走法
  const groupedMoves: Array<{ white?: any, black?: any, moveNumber: number }> = []
  for (let i = 0; i < moves.length; i += 2) {
    groupedMoves.push({
      white: moves[i],
      black: moves[i + 1],
      moveNumber: Math.floor(i / 2) + 1
    })
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-4 border-b bg-gray-50">
        <h3 className="font-semibold text-gray-900 flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          走法记录
        </h3>
      </div>
      
      <div className="max-h-80 overflow-y-auto">
        <div className="p-2">
          {groupedMoves.map((pair, pairIndex) => (
            <div key={pairIndex} className="mb-1">
              {/* 回合数 */}
              <div className="flex items-center">
                <span className="text-xs text-gray-500 w-8 font-mono">
                  {pair.moveNumber}.
                </span>
                
                {/* 白方走法 */}
                {pair.white && (
                  <div
                    onClick={() => setCurrentMoveIndex(pairIndex * 2 + 1)}
                    className={`
                      flex items-center justify-between p-2 rounded cursor-pointer hover:bg-gray-50 transition-colors flex-1 mr-1
                      ${pairIndex * 2 + 1 === currentMoveIndex ? 'bg-blue-50 border border-blue-200' : ''}
                    `}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-semibold text-sm">
                        {pair.white.move}
                      </span>
                      {getClassificationIcon(pair.white.classification.type) && (
                        <span 
                          className="text-xs font-bold"
                          style={{ color: getClassificationColor(pair.white.classification.type) }}
                        >
                          {getClassificationIcon(pair.white.classification.type)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* 评估值 */}
                      <span className={`text-xs font-mono ${
                        pair.white.evaluation > 0.5 ? 'text-green-600' :
                        pair.white.evaluation < -0.5 ? 'text-red-600' :
                        'text-gray-600'
                      }`}>
                        {pair.white.evaluation > 0 ? '+' : ''}{pair.white.evaluation.toFixed(1)}
                      </span>

                      {/* 走法分类标记 */}
                      <div 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: getClassificationColor(pair.white.classification.type) }}
                        title={getClassificationText(pair.white.classification.type)}
                      />

                      {/* 关键步标记 */}
                      {pair.white.isKeyMove && (
                        <span className="text-yellow-500 text-xs">⭐</span>
                      )}
                    </div>
                  </div>
                )}

                {/* 黑方走法 */}
                {pair.black && (
                  <div
                    onClick={() => setCurrentMoveIndex(pairIndex * 2 + 2)}
                    className={`
                      flex items-center justify-between p-2 rounded cursor-pointer hover:bg-gray-50 transition-colors flex-1 ml-1
                      ${pairIndex * 2 + 2 === currentMoveIndex ? 'bg-blue-50 border border-blue-200' : ''}
                    `}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-semibold text-sm">
                        {pair.black.move}
                      </span>
                      {getClassificationIcon(pair.black.classification.type) && (
                        <span 
                          className="text-xs font-bold"
                          style={{ color: getClassificationColor(pair.black.classification.type) }}
                        >
                          {getClassificationIcon(pair.black.classification.type)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* 评估值 */}
                      <span className={`text-xs font-mono ${
                        pair.black.evaluation > 0.5 ? 'text-green-600' :
                        pair.black.evaluation < -0.5 ? 'text-red-600' :
                        'text-gray-600'
                      }`}>
                        {pair.black.evaluation > 0 ? '+' : ''}{pair.black.evaluation.toFixed(1)}
                      </span>

                      {/* 走法分类标记 */}
                      <div 
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: getClassificationColor(pair.black.classification.type) }}
                        title={getClassificationText(pair.black.classification.type)}
                      />

                      {/* 关键步标记 */}
                      {pair.black.isKeyMove && (
                        <span className="text-yellow-500 text-xs">⭐</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部统计信息 */}
      <div className="p-3 border-t bg-gray-50">
        <div className="flex justify-between items-center text-xs text-gray-600">
          <span>总计 {moves.length} 步</span>
          <span>关键步 {analysis.keyMoves.length} 个</span>
        </div>
      </div>
    </div>
  )
}

export default MoveList