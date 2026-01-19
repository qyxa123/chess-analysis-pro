import React from 'react'
import { GameAnalysis } from '../store/gameStore'

interface MoveClassificationStatsProps {
  analysis: GameAnalysis
}

const MoveClassificationStats: React.FC<MoveClassificationStatsProps> = ({ analysis }) => {
  // 统计走法分类
  const stats = analysis.moves.reduce((acc, move) => {
    acc[move.classification.type] = (acc[move.classification.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // 分类定义
  const classifications = [
    { type: 'brilliant', label: '精彩', icon: '⭐', color: 'bg-blue-600', textColor: 'text-blue-600' },
    { type: 'great', label: '很棒', icon: '🎯', color: 'bg-green-600', textColor: 'text-green-600' },
    { type: 'best', label: '最佳', icon: '✅', color: 'bg-green-500', textColor: 'text-green-500' },
    { type: 'excellent', label: '优秀', icon: '👍', color: 'bg-green-400', textColor: 'text-green-400' },
    { type: 'good', label: '不错', icon: '👌', color: 'bg-green-300', textColor: 'text-green-300' },
    { type: 'book', label: '理论', icon: '📖', color: 'bg-gray-500', textColor: 'text-gray-500' },
    { type: 'inaccuracy', label: '不精确', icon: '⚠️', color: 'bg-yellow-500', textColor: 'text-yellow-500' },
    { type: 'mistake', label: '失误', icon: '❌', color: 'bg-orange-500', textColor: 'text-orange-500' },
    { type: 'miss', label: '错失', icon: '😞', color: 'bg-red-400', textColor: 'text-red-400' },
    { type: 'blunder', label: '严重失误', icon: '💥', color: 'bg-red-600', textColor: 'text-red-600' }
  ]

  const totalMoves = analysis.moves.length
  const goodMoves = (stats.brilliant || 0) + (stats.great || 0) + (stats.best || 0) + (stats.excellent || 0) + (stats.good || 0)
  const neutralMoves = (stats.book || 0) + (stats.inaccuracy || 0)
  const badMoves = (stats.mistake || 0) + (stats.miss || 0) + (stats.blunder || 0)

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* 标题栏 */}
      <div className="p-4 border-b bg-gradient-to-r from-green-50 to-blue-50">
        <h3 className="font-semibold text-gray-900 flex items-center">
          <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
            <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
          </svg>
          走法分类统计
        </h3>
        <p className="text-xs text-gray-600 mt-1">详细的走法质量分析</p>
      </div>

      <div className="p-4">
        {/* 总体统计 */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-green-50 rounded-lg p-3 border border-green-200">
            <div className="text-2xl font-bold text-green-600 mb-1">{goodMoves}</div>
            <div className="text-xs text-green-700">优秀走法</div>
            <div className="text-xs text-gray-600 mt-1">
              {((goodMoves / totalMoves) * 100).toFixed(1)}%
            </div>
          </div>
          
          <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200">
            <div className="text-2xl font-bold text-yellow-600 mb-1">{neutralMoves}</div>
            <div className="text-xs text-yellow-700">一般走法</div>
            <div className="text-xs text-gray-600 mt-1">
              {((neutralMoves / totalMoves) * 100).toFixed(1)}%
            </div>
          </div>
          
          <div className="bg-red-50 rounded-lg p-3 border border-red-200">
            <div className="text-2xl font-bold text-red-600 mb-1">{badMoves}</div>
            <div className="text-xs text-red-700">失误走法</div>
            <div className="text-xs text-gray-600 mt-1">
              {((badMoves / totalMoves) * 100).toFixed(1)}%
            </div>
          </div>
        </div>

        {/* 详细分类 */}
        <div className="space-y-2">
          {classifications.map((classification) => {
            const count = stats[classification.type] || 0
            if (count === 0) return null
            
            const percentage = (count / totalMoves) * 100
            
            return (
              <div key={classification.type} className="group">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{classification.icon}</span>
                    <span className="text-sm font-medium text-gray-700">
                      {classification.label}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-xs text-gray-500">
                      {percentage.toFixed(1)}%
                    </span>
                    <span className={`text-sm font-bold ${classification.textColor}`}>
                      {count}
                    </span>
                  </div>
                </div>
                
                {/* 进度条 */}
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className={`${classification.color} h-2 rounded-full transition-all duration-500 ease-out`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* 分析洞察 */}
        <div className="mt-6 pt-4 border-t">
          <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
            分析洞察
          </h4>
          
          <div className="space-y-2 text-sm">
            {badMoves === 0 && (
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-green-800">
                    完美表现！整局没有明显失误，展现了出色的棋艺。
                  </span>
                </div>
              </div>
            )}
            
            {badMoves > 0 && badMoves <= 3 && (
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start">
                  <span className="text-blue-500 mr-2">ℹ</span>
                  <span className="text-blue-800">
                    表现良好，只有少量失误。继续保持专注，避免关键时刻的错误。
                  </span>
                </div>
              </div>
            )}
            
            {badMoves > 3 && badMoves <= 6 && (
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-start">
                  <span className="text-yellow-500 mr-2">⚠</span>
                  <span className="text-yellow-800">
                    有一些失误影响了局面。建议多花时间思考关键位置的走法。
                  </span>
                </div>
              </div>
            )}
            
            {badMoves > 6 && (
              <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-start">
                  <span className="text-red-500 mr-2">!</span>
                  <span className="text-red-800">
                    失误较多，建议加强基础训练，提高计算能力和局面判断。
                  </span>
                </div>
              </div>
            )}
            
            {(stats.brilliant || 0) > 0 && (
              <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-start">
                  <span className="text-purple-500 mr-2">⭐</span>
                  <span className="text-purple-800">
                    发现了 {stats.brilliant} 个精彩走法！展现了出色的战术眼光。
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MoveClassificationStats
