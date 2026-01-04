import React, { useState, useEffect } from 'react'
import { Chess } from 'chess.js'
import { useGameStore } from '../store/gameStore'

interface OpeningMove {
  move: string
  frequency: number
  winRate: number
  drawRate: number
  lossRate: number
  games: number
}

interface OpeningData {
  name: string
  eco: string
  moves: OpeningMove[]
  description: string
}

const OpeningExplorer: React.FC = () => {
  const { game, currentMoveIndex, analysis } = useGameStore()
  const [openingData, setOpeningData] = useState<OpeningData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!game || !analysis || currentMoveIndex > 15) return // 只在开局阶段显示

    loadOpeningData()
  }, [game, currentMoveIndex])

  const loadOpeningData = async () => {
    setIsLoading(true)
    
    // 模拟开局数据库查询
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const mockOpeningData: OpeningData = {
      name: "意大利开局",
      eco: "C50",
      moves: [
        { move: "Bc5", frequency: 45.2, winRate: 42.1, drawRate: 35.8, lossRate: 22.1, games: 15420 },
        { move: "Be7", frequency: 32.8, winRate: 38.9, drawRate: 38.2, lossRate: 22.9, games: 11200 },
        { move: "f5", frequency: 12.4, winRate: 35.6, drawRate: 32.1, lossRate: 32.3, games: 4230 },
        { move: "Nf6", frequency: 6.8, winRate: 41.2, drawRate: 36.8, lossRate: 22.0, games: 2310 },
        { move: "d6", frequency: 2.8, winRate: 39.1, drawRate: 35.2, lossRate: 25.7, games: 950 }
      ],
      description: "意大利开局是一个古老而经典的开局，白方快速出动主教到c4格，控制中心并威胁f7弱点。"
    }

    setOpeningData(mockOpeningData)
    setIsLoading(false)
  }

  if (!game || currentMoveIndex > 15) return null

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        📚 开局探索器
        {isLoading && (
          <div className="ml-2 animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
        )}
      </h3>

      {openingData ? (
        <div className="space-y-4">
          {/* 开局信息 */}
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold text-blue-800">{openingData.name}</h4>
              <span className="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded">
                {openingData.eco}
              </span>
            </div>
            <p className="text-sm text-blue-700">{openingData.description}</p>
          </div>

          {/* 候选走法 */}
          <div>
            <h4 className="font-semibold mb-3">主流走法</h4>
            <div className="space-y-2">
              {openingData.moves.map((moveData, index) => (
                <div key={index} className="border rounded-lg p-3 hover:bg-gray-50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono font-semibold">{moveData.move}</span>
                    <span className="text-sm text-gray-600">
                      {moveData.frequency}% ({moveData.games.toLocaleString()} 局)
                    </span>
                  </div>
                  
                  {/* 胜率条 */}
                  <div className="flex h-2 rounded-full overflow-hidden mb-2">
                    <div 
                      className="bg-green-500" 
                      style={{ width: `${moveData.winRate}%` }}
                      title={`胜率: ${moveData.winRate}%`}
                    />
                    <div 
                      className="bg-gray-400" 
                      style={{ width: `${moveData.drawRate}%` }}
                      title={`和率: ${moveData.drawRate}%`}
                    />
                    <div 
                      className="bg-red-500" 
                      style={{ width: `${moveData.lossRate}%` }}
                      title={`负率: ${moveData.lossRate}%`}
                    />
                  </div>
                  
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>胜 {moveData.winRate}%</span>
                    <span>和 {moveData.drawRate}%</span>
                    <span>负 {moveData.lossRate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 大师对局 */}
          <div className="p-3 bg-yellow-50 rounded-lg">
            <h4 className="font-semibold text-yellow-800 mb-2">💡 大师建议</h4>
            <p className="text-sm text-yellow-700">
              在这个局面中，最受大师青睐的走法是 <strong>Bc5</strong>，
              它能够保持开局的主动性并为中局做好准备。
            </p>
          </div>

          {/* 相关课程 */}
          <div className="p-3 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">📖 推荐学习</h4>
            <div className="space-y-1 text-sm">
              <button className="text-green-700 hover:text-green-900 underline block">
                • 意大利开局基础课程
              </button>
              <button className="text-green-700 hover:text-green-900 underline block">
                • 中心控制战术训练
              </button>
              <button className="text-green-700 hover:text-green-900 underline block">
                • f7弱点攻击练习
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <p>正在加载开局数据...</p>
        </div>
      )}
    </div>
  )
}

export default OpeningExplorer