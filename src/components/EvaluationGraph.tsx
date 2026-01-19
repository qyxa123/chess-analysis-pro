import React, { useState } from 'react'
import { useGameStore } from '../store/gameStore'

const EvaluationGraph: React.FC = () => {
  const { analysis, currentMoveIndex, setCurrentMoveIndex } = useGameStore()
  const [hoveredMove, setHoveredMove] = useState<number | null>(null)

  if (!analysis) return null

  const graphData = analysis.gameGraph
  const maxEval = 5
  const minEval = -5
  const graphHeight = 200
  const graphWidth = 800

  // 将评估值转换为Y坐标
  const evalToY = (evaluation: number): number => {
    const clamped = Math.max(minEval, Math.min(maxEval, evaluation))
    const normalized = (clamped - minEval) / (maxEval - minEval)
    return graphHeight - (normalized * graphHeight)
  }

  // 生成SVG路径
  const generatePath = (): string => {
    if (graphData.length === 0) return ''
    
    const points = graphData.map((point, index) => {
      const x = (index / (graphData.length - 1)) * graphWidth
      const y = evalToY(point.evaluation)
      return `${x},${y}`
    })
    
    return `M ${points.join(' L ')}`
  }

  // 生成填充区域路径
  const generateFillPath = (): string => {
    if (graphData.length === 0) return ''
    
    const centerY = evalToY(0)
    const points = graphData.map((point, index) => {
      const x = (index / (graphData.length - 1)) * graphWidth
      const y = evalToY(point.evaluation)
      return `${x},${y}`
    })
    
    return `M 0,${centerY} L ${points.join(' L ')} L ${graphWidth},${centerY} Z`
  }

  const handleGraphClick = (event: React.MouseEvent<SVGSVGElement>) => {
    const svg = event.currentTarget
    const rect = svg.getBoundingClientRect()
    const x = event.clientX - rect.left
    const moveIndex = Math.round((x / graphWidth) * (graphData.length - 1))
    
    if (moveIndex >= 0 && moveIndex < graphData.length) {
      setCurrentMoveIndex(moveIndex)
    }
  }

  const handleMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    const svg = event.currentTarget
    const rect = svg.getBoundingClientRect()
    const x = event.clientX - rect.left
    const moveIndex = Math.round((x / graphWidth) * (graphData.length - 1))
    
    if (moveIndex >= 0 && moveIndex < graphData.length) {
      setHoveredMove(moveIndex)
    }
  }

  const handleMouseLeave = () => {
    setHoveredMove(null)
  }

  const currentX = (currentMoveIndex / (graphData.length - 1)) * graphWidth
  const hoveredX = hoveredMove !== null ? (hoveredMove / (graphData.length - 1)) * graphWidth : null

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* 标题栏 */}
      <div className="p-4 border-b bg-gradient-to-r from-purple-50 to-blue-50">
        <h3 className="font-semibold text-gray-900 flex items-center">
          <svg className="w-5 h-5 mr-2 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
          </svg>
          局势变化图
        </h3>
        <p className="text-xs text-gray-600 mt-1">点击图表跳转到对应步数</p>
      </div>

      {/* 图表区域 */}
      <div className="p-4">
        <div className="relative" style={{ height: `${graphHeight + 40}px` }}>
          {/* Y轴标签 */}
          <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col justify-between text-xs text-gray-600">
            <div className="flex items-center justify-end pr-2">
              <span className="text-green-600 font-semibold">+{maxEval}</span>
            </div>
            <div className="flex items-center justify-end pr-2">
              <span className="text-green-500">+2</span>
            </div>
            <div className="flex items-center justify-end pr-2">
              <span className="text-gray-600">0</span>
            </div>
            <div className="flex items-center justify-end pr-2">
              <span className="text-red-500">-2</span>
            </div>
            <div className="flex items-center justify-end pr-2">
              <span className="text-red-600 font-semibold">{minEval}</span>
            </div>
          </div>

          {/* SVG 图表 */}
          <div className="ml-12">
            <svg
              width={graphWidth}
              height={graphHeight}
              className="border border-gray-200 rounded-lg cursor-pointer bg-gradient-to-b from-green-50 via-gray-50 to-red-50"
              onClick={handleGraphClick}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* 网格线 */}
              {[0, 1, 2, 3, 4].map((i) => {
                const y = (i / 4) * graphHeight
                return (
                  <line
                    key={i}
                    x1="0"
                    y1={y}
                    x2={graphWidth}
                    y2={y}
                    stroke="#e5e7eb"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                )
              })}

              {/* 中心线 (0评估) */}
              <line
                x1="0"
                y1={evalToY(0)}
                x2={graphWidth}
                y2={evalToY(0)}
                stroke="#9ca3af"
                strokeWidth="2"
              />

              {/* 填充区域 */}
              <path
                d={generateFillPath()}
                fill="url(#gradient)"
                opacity="0.3"
              />

              {/* 渐变定义 */}
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#6b7280" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>

              {/* 评估曲线 */}
              <path
                d={generatePath()}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* 关键步标记 */}
              {analysis.keyMoves.map((moveIndex) => {
                if (moveIndex >= graphData.length) return null
                const x = (moveIndex / (graphData.length - 1)) * graphWidth
                const y = evalToY(graphData[moveIndex].evaluation)
                return (
                  <g key={moveIndex}>
                    <circle
                      cx={x}
                      cy={y}
                      r="6"
                      fill="#fbbf24"
                      stroke="#f59e0b"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y - 12}
                      textAnchor="middle"
                      fontSize="16"
                    >
                      ⭐
                    </text>
                  </g>
                )
              })}

              {/* 当前位置指示器 */}
              {currentMoveIndex > 0 && (
                <g>
                  <line
                    x1={currentX}
                    y1="0"
                    x2={currentX}
                    y2={graphHeight}
                    stroke="#3b82f6"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={currentX}
                    cy={evalToY(graphData[currentMoveIndex]?.evaluation || 0)}
                    r="8"
                    fill="#3b82f6"
                    stroke="white"
                    strokeWidth="3"
                  />
                </g>
              )}

              {/* 悬停指示器 */}
              {hoveredX !== null && hoveredMove !== null && hoveredMove !== currentMoveIndex && (
                <g>
                  <line
                    x1={hoveredX}
                    y1="0"
                    x2={hoveredX}
                    y2={graphHeight}
                    stroke="#9ca3af"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx={hoveredX}
                    cy={evalToY(graphData[hoveredMove]?.evaluation || 0)}
                    r="6"
                    fill="#9ca3af"
                    stroke="white"
                    strokeWidth="2"
                  />
                </g>
              )}
            </svg>

            {/* X轴标签 */}
            <div className="flex justify-between mt-2 text-xs text-gray-600">
              <span>开局</span>
              <span>中局</span>
              <span>残局</span>
            </div>
          </div>

          {/* 悬停信息提示 */}
          {hoveredMove !== null && graphData[hoveredMove] && (
            <div
              className="absolute bg-gray-900 text-white px-3 py-2 rounded-lg shadow-lg text-sm pointer-events-none z-10"
              style={{
                left: `${hoveredX! + 60}px`,
                top: `${evalToY(graphData[hoveredMove].evaluation) - 40}px`,
                transform: 'translateX(-50%)'
              }}
            >
              <div className="font-semibold">第 {hoveredMove} 步</div>
              <div className="text-xs">
                评估: {graphData[hoveredMove].evaluation > 0 ? '+' : ''}
                {graphData[hoveredMove].evaluation.toFixed(2)}
              </div>
            </div>
          )}
        </div>

        {/* 图例 */}
        <div className="mt-4 pt-4 border-t flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
            <span className="text-gray-700">评估曲线</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-yellow-400 rounded-full mr-2"></div>
            <span className="text-gray-700">关键步</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border-2 border-blue-500 rounded-full mr-2"></div>
            <span className="text-gray-700">当前位置</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EvaluationGraph
