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
  popularity: number
}

const OpeningExplorer: React.FC = () => {
  const { game, currentMoveIndex, analysis } = useGameStore()
  const [openingData, setOpeningData] = useState<OpeningData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedMove, setSelectedMove] = useState<OpeningMove | null>(null)

  useEffect(() => {
    if (!game || !analysis || currentMoveIndex > 15) return

    loadOpeningData()
  }, [game, currentMoveIndex])

  const loadOpeningData = async () => {
    setIsLoading(true)
    
    // 模拟开局数据库查询
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const mockOpeningData: OpeningData = {
      name: "意大利开局",
      eco: "C50",
      popularity: 87,
      moves: [
        { move: "Bc5", frequency: 45.2, winRate: 42.1, drawRate: 35.8, lossRate: 22.1, games: 15420 },
        { move: "Be7", frequency: 32.8, winRate: 38.9, drawRate: 38.2, lossRate: 22.9, games: 11200 },
        { move: "f5", frequency: 12.4, winRate: 35.6, drawRate: 32.1, lossRate: 32.3, games: 4230 },
        { move: "Nf6", frequency: 6.8, winRate: 41.2, drawRate: 36.8, lossRate: 22.0, games: 2310 },
        { move: "d6", frequency: 2.8, winRate: 39.1, drawRate: 35.2, lossRate: 25.7, games: 950 }
      ],
      description: "意大利开局是一个古老而经典的开局，白方快速出动主教到c4格，控制中心并威胁f7弱点。这个开局强调快速发展和对中心的控制。"
    }

    setOpeningData(mockOpeningData)
    setIsLoading(false)
  }

  if (!game || currentMoveIndex > 15) return null

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Chess.com 风格的标题栏 */}
      <div className="p-4 border-b bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-600 rounded-full flex items-center justify-center mr-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">开局探索器</h3>
              <p className="text-xs text-gray-600">大师对局数据库</p>
            </div>
          </div>
          {isLoading && (
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-orange-600 border-t-transparent"></div>
          )}
        </div>
      </div>

      {openingData ? (
        <div className="p-4 space-y-4">
          {/* 开局信息卡片 */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-bold text-blue-900 text-lg">{openingData.name}</h4>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm text-blue-700 bg-blue-100 px-2 py-0.5 rounded font-mono">
                    {openingData.eco}
                  </span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm text-gray-700">流行度: {openingData.popularity}%</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-blue-800 leading-relaxed">{openingData.description}</p>
          </div>

          {/* 候选走法列表 */}
          <div>
            <h4 className="font-semibold mb-3 flex items-center text-gray-800">
              <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              主流走法 ({openingData.moves.length})
            </h4>
            <div className="space-y-2">
              {openingData.moves.map((moveData, index) => (
                <div 
                  key={index} 
                  className={`border rounded-lg p-3 cursor-pointer transition-all ${
                    selectedMove === moveData 
                      ? 'bg-blue-50 border-blue-300 shadow-md' 
                      : 'hover:bg-gray-50 border-gray-200'
                  }`}
                  onClick={() => setSelectedMove(selectedMove === moveData ? null : moveData)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg font-bold text-gray-700">#{index + 1}</span>
                      <span className="font-mono font-bold text-lg text-gray-900">{moveData.move}</span>
                      {index === 0 && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-semibold">
                          最流行
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-700">
                        {moveData.frequency}%
                      </div>
                      <div className="text-xs text-gray-500">
                        {moveData.games.toLocaleString()} 局
                      </div>
                    </div>
                  </div>
                  
                  {/* 胜率条 */}
                  <div className="flex h-3 rounded-full overflow-hidden mb-2 shadow-inner">
                    <div 
                      className="bg-gradient-to-r from-green-400 to-green-500" 
                      style={{ width: `${moveData.winRate}%` }}
                      title={`胜率: ${moveData.winRate}%`}
                    />
                    <div 
                      className="bg-gradient-to-r from-gray-300 to-gray-400" 
                      style={{ width: `${moveData.drawRate}%` }}
                      title={`和率: ${moveData.drawRate}%`}
                    />
                    <div 
                      className="bg-gradient-to-r from-red-400 to-red-500" 
                      style={{ width: `${moveData.lossRate}%` }}
                      title={`负率: ${moveData.lossRate}%`}
                    />
                  </div>
                  
                  <div className="flex justify-between text-xs">
                    <span className="text-green-700 font-medium">
                      ✓ 胜 {moveData.winRate}%
                    </span>
                    <span className="text-gray-600 font-medium">
                      = 和 {moveData.drawRate}%
                    </span>
                    <span className="text-red-700 font-medium">
                      ✗ 负 {moveData.lossRate}%
                    </span>
                  </div>

                  {/* 展开的详细信息 */}
                  {selectedMove === moveData && (
                    <div className="mt-3 pt-3 border-t border-blue-200">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-white rounded p-2">
                          <div className="text-gray-600 text-xs">平均评估</div>
                          <div className="font-bold text-green-600">+0.3</div>
                        </div>
                        <div className="bg-white rounded p-2">
                          <div className="text-gray-600 text-xs">平均等级</div>
                          <div className="font-bold text-blue-600">2400+</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 大师建议 */}
          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-4 border border-yellow-200">
            <h4 className="font-semibold text-yellow-900 mb-2 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              大师建议
            </h4>
            <p className="text-sm text-yellow-800">
              在这个局面中，最受大师青睐的走法是 <strong className="font-mono">{openingData.moves[0].move}</strong>，
              它能够保持开局的主动性并为中局做好准备。这个走法在高水平对局中的胜率达到 <strong>{openingData.moves[0].winRate}%</strong>。
            </p>
          </div>

          {/* 学习资源 */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
            <h4 className="font-semibold text-green-900 mb-3 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
              推荐学习
            </h4>
            <div className="space-y-2">
              <button className="w-full text-left p-2 bg-white rounded hover:bg-green-100 transition-colors border border-green-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-800">📚 {openingData.name}基础课程</span>
                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </button>
              <button className="w-full text-left p-2 bg-white rounded hover:bg-green-100 transition-colors border border-green-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-800">🎯 中心控制战术训练</span>
                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </button>
              <button className="w-full text-left p-2 bg-white rounded hover:bg-green-100 transition-colors border border-green-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-800">⚔️ f7弱点攻击练习</span>
                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
          </div>
          <p className="text-gray-600">正在加载开局数据...</p>
          <p className="text-sm text-gray-500 mt-2">连接到大师对局数据库</p>
        </div>
      )}
    </div>
  )
}

export default OpeningExplorer