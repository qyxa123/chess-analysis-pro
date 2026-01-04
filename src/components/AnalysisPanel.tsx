import React, { useState } from 'react'
import { useGameStore } from '../store/gameStore'

const AnalysisPanel: React.FC = () => {
  const { analysis, currentMoveIndex } = useGameStore()
  const [showEvaluationBar, setShowEvaluationBar] = useState(true)
  const [showEngineLines, setShowEngineLines] = useState(true)
  const [showArrows, setShowArrows] = useState(true)
  const [showThreats, setShowThreats] = useState(true)

  if (!analysis) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">分析面板</h3>
        <p className="text-gray-600">等待分析数据...</p>
      </div>
    )
  }

  const currentMove = currentMoveIndex > 0 ? analysis.moves[currentMoveIndex - 1] : null

  return (
    <div className="space-y-4">
      {/* 分析控制面板 */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-lg font-semibold mb-4">分析控制</h3>
        <div className="space-y-3">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showEvaluationBar}
              onChange={(e) => setShowEvaluationBar(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">评估条</span>
          </label>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showEngineLines}
              onChange={(e) => setShowEngineLines(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">引擎变例</span>
          </label>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showArrows}
              onChange={(e) => setShowArrows(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">建议箭头</span>
          </label>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showThreats}
              onChange={(e) => setShowThreats(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm">威胁提示</span>
          </label>
        </div>
      </div>

      {/* 评估信息 */}
      {showEvaluationBar && (
        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="font-semibold mb-3">局面评估</h4>
          {currentMove ? (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">当前评估:</span>
                <span className={`font-bold ${
                  currentMove.evaluation > 0 ? 'text-green-600' : 
                  currentMove.evaluation < 0 ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {currentMove.evaluation > 0 ? '+' : ''}{currentMove.evaluation.toFixed(2)}
                </span>
              </div>
              
              {/* 评估条 */}
              <div className="w-full bg-gray-200 rounded-full h-4 mb-3">
                <div 
                  className="bg-gradient-to-r from-red-500 to-green-500 h-4 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${Math.min(100, Math.max(0, (currentMove.evaluation + 5) * 10))}%` 
                  }}
                />
              </div>
              
              <div className="text-xs text-gray-500 flex justify-between">
                <span>黑方优势</span>
                <span>均势</span>
                <span>白方优势</span>
              </div>
            </div>
          ) : (
            <p className="text-gray-600 text-sm">选择一个走法查看评估</p>
          )}
        </div>
      )}

      {/* 引擎变例 */}
      {showEngineLines && currentMove && (
        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="font-semibold mb-3">引擎建议</h4>
          {currentMove.classification.bestMove ? (
            <div className="space-y-2">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-sm font-semibold text-green-800 mb-1">最佳走法:</div>
                <div className="text-sm text-green-700 font-mono">
                  {currentMove.classification.bestMove}
                </div>
              </div>
              
              {currentMove.followUp && currentMove.followUp.length > 0 && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-sm font-semibold text-blue-800 mb-2">主要变例:</div>
                  <div className="space-y-1">
                    {currentMove.followUp.slice(0, 3).map((line, index) => (
                      <div key={index} className="text-sm text-blue-700 font-mono">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-gray-600 text-sm">暂无引擎建议</p>
          )}
        </div>
      )}

      {/* 威胁分析 */}
      {showThreats && currentMove && currentMove.threats && currentMove.threats.length > 0 && (
        <div className="bg-white rounded-lg shadow p-4">
          <h4 className="font-semibold mb-3 text-red-600 flex items-center">
            ⚠️ 威胁分析
          </h4>
          <div className="space-y-2">
            {currentMove.threats.map((threat, index) => (
              <div key={index} className="p-3 bg-red-50 rounded border-l-4 border-red-400">
                <div className="flex items-start">
                  <span className="text-red-500 mr-2 mt-0.5">•</span>
                  <div className="text-sm text-red-700">{threat}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 走法历史 */}
      <div className="bg-white rounded-lg shadow p-4">
        <h4 className="font-semibold mb-3">走法历史</h4>
        <div className="max-h-64 overflow-y-auto">
          <div className="space-y-1">
            {analysis.moves.map((move, index) => (
              <div 
                key={index}
                className={`flex items-center justify-between p-2 rounded text-sm cursor-pointer hover:bg-gray-50 ${
                  index + 1 === currentMoveIndex ? 'bg-blue-50 border border-blue-200' : ''
                }`}
                onClick={() => useGameStore.getState().setCurrentMoveIndex(index + 1)}
              >
                <span className="font-mono">{Math.floor(index / 2) + 1}{index % 2 === 0 ? '.' : '...'} {move.move}</span>
                <span className={`text-xs px-2 py-1 rounded ${
                  move.classification.type === 'best' ? 'bg-green-100 text-green-800' :
                  move.classification.type === 'blunder' ? 'bg-red-100 text-red-800' :
                  move.classification.type === 'mistake' ? 'bg-orange-100 text-orange-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {move.classification.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalysisPanel