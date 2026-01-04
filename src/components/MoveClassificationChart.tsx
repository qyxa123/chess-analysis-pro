import React from 'react'
import { GameAnalysis } from '../store/gameStore'
import { getClassificationColor, getClassificationText } from '../utils/helpers'

interface MoveClassificationChartProps {
  analysis: GameAnalysis
}

const MoveClassificationChart: React.FC<MoveClassificationChartProps> = ({ analysis }) => {
  const getMoveClassificationCounts = () => {
    const counts: Record<string, number> = {
      brilliant: 0,
      great: 0,
      best: 0,
      excellent: 0,
      good: 0,
      book: 0,
      inaccuracy: 0,
      mistake: 0,
      miss: 0,
      blunder: 0
    }

    analysis.moves.forEach(move => {
      counts[move.classification.type]++
    })

    return counts
  }

  const counts = getMoveClassificationCounts()
  const totalMoves = analysis.moves.length
  
  // 只显示有数据的分类
  const nonZeroCounts = Object.entries(counts).filter(([_, count]) => count > 0)

  const getClassificationIcon = (type: string): string => {
    const icons: Record<string, string> = {
      brilliant: '!!',
      great: '!',
      best: '✓',
      excellent: '✓',
      good: '○',
      book: '📖',
      inaccuracy: '?!',
      mistake: '?',
      miss: '?!',
      blunder: '??'
    }
    return icons[type] || '○'
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">走法分类统计</h3>
      
      <div className="space-y-3">
        {nonZeroCounts.map(([type, count]) => {
          const percentage = ((count / totalMoves) * 100).toFixed(1)
          const color = getClassificationColor(type)
          
          return (
            <div key={type} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-4 h-4 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: color }}
                >
                  {getClassificationIcon(type)}
                </div>
                <span className="text-sm font-medium capitalize">
                  {getClassificationText(type)}
                </span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ 
                      backgroundColor: color,
                      width: `${(count / Math.max(...Object.values(counts))) * 100}%`
                    }}
                  />
                </div>
                <div className="text-sm font-semibold w-8 text-right">
                  {count}
                </div>
                <div className="text-xs text-gray-500 w-12 text-right">
                  {percentage}%
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* 总结 */}
      <div className="mt-6 pt-4 border-t">
        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <div className="font-semibold text-green-600">
              {counts.brilliant + counts.great + counts.best + counts.excellent}
            </div>
            <div className="text-gray-600">优秀走法</div>
          </div>
          <div>
            <div className="font-semibold text-yellow-600">
              {counts.good + counts.book + counts.inaccuracy}
            </div>
            <div className="text-gray-600">一般走法</div>
          </div>
          <div>
            <div className="font-semibold text-red-600">
              {counts.mistake + counts.miss + counts.blunder}
            </div>
            <div className="text-gray-600">失误走法</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MoveClassificationChart