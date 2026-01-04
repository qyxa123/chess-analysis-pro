import React, { useEffect, useState } from 'react'
import { useGameStore } from '../store/gameStore'
import { useNavigate } from 'react-router-dom'
import ChessBoard from '../components/ChessBoard'
import GameControls from '../components/GameControls'
import CoachPanel from '../components/CoachPanel'
import MoveList from '../components/MoveList'
import AccuracyDisplay from '../components/AccuracyDisplay'
import { analyzeGame } from '../services/engineService'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts'

const GameReview: React.FC = () => {
  const { game, analysis, isAnalyzing, setAnalysis, setIsAnalyzing } = useGameStore()
  const navigate = useNavigate()
  const [showOverview, setShowOverview] = useState(true)

  // 启用键盘快捷键
  useKeyboardShortcuts()

  useEffect(() => {
    if (!game) {
      navigate('/')
      return
    }

    if (!analysis && !isAnalyzing) {
      setIsAnalyzing(true)
      analyzeGame(game).then((result) => {
        setAnalysis(result)
        setIsAnalyzing(false)
      })
    }
  }, [game, analysis, isAnalyzing, navigate, setAnalysis, setIsAnalyzing])

  if (!game) {
    return null
  }

  if (isAnalyzing) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">正在分析对局...</p>
          <p className="text-sm text-gray-500 mt-2">使用 Stockfish 引擎深度分析中</p>
        </div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-gray-600">分析数据加载中...</p>
      </div>
    )
  }

  // 计算走法分类统计
  const moveStats = analysis.moves.reduce((acc, move) => {
    acc[move.classification.type] = (acc[move.classification.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  if (showOverview) {
    return (
      <div className="space-y-6">
        {/* 概览页面 */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-900">对局概览</h2>
            <button
              onClick={() => setShowOverview(false)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              开始复盘 →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* 准确度显示 */}
            <div className="lg:col-span-2 xl:col-span-1">
              <AccuracyDisplay analysis={analysis} />
            </div>

            {/* 走法分类统计 */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">走法分类</h3>
              <div className="space-y-2">
                {Object.entries(moveStats).map(([type, count]) => (
                  <div key={type} className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className={`w-3 h-3 rounded-full mr-2 ${getClassificationColor(type)}`}></span>
                      <span className="text-sm capitalize">{getClassificationText(type)}</span>
                    </div>
                    <span className="font-semibold">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 对局信息 */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">对局信息</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-gray-600">开局:</span>
                  <span className="ml-2 font-semibold">{analysis.openingName}</span>
                </div>
                <div>
                  <span className="text-gray-600">总步数:</span>
                  <span className="ml-2 font-semibold">{analysis.moves.length}</span>
                </div>
                <div>
                  <span className="text-gray-600">关键步:</span>
                  <span className="ml-2 font-semibold">{analysis.keyMoves.length}</span>
                </div>
                <div>
                  <span className="text-gray-600">理论步数:</span>
                  <span className="ml-2 font-semibold">{analysis.lastBookMove || 0}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 局势图表 */}
          <div className="mt-6 bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">局势变化图</h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
              <div className="text-center text-gray-500">
                <svg className="w-16 h-16 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <p>局势图表将在这里显示</p>
                <p className="text-sm">显示每一步的评估变化</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 返回概览按钮 */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setShowOverview(true)}
          className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
        >
          ← 返回概览
        </button>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-600">
            关键步模式 - 点击"下一个关键步"跳转到重要位置
          </div>
          <div className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded">
            快捷键: ← → 上下步 | Shift+← → 关键步 | 空格 下一步
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* 左侧：棋盘 (8列) */}
        <div className="xl:col-span-8">
          <ChessBoard />
          <div className="mt-4">
            <GameControls />
          </div>
        </div>

        {/* 右侧：分析面板 (4列) */}
        <div className="xl:col-span-4 space-y-6">
          {/* 教练面板 */}
          <CoachPanel />
          
          {/* 走法列表 */}
          <MoveList />
        </div>
      </div>
    </div>
  )

  function getClassificationColor(type: string): string {
    const colors: Record<string, string> = {
      brilliant: 'bg-blue-600',
      great: 'bg-green-600',
      best: 'bg-green-500',
      excellent: 'bg-green-400',
      good: 'bg-green-300',
      book: 'bg-gray-500',
      inaccuracy: 'bg-yellow-500',
      mistake: 'bg-orange-500',
      miss: 'bg-red-400',
      blunder: 'bg-red-600'
    }
    return colors[type] || 'bg-gray-400'
  }

  function getClassificationText(type: string): string {
    const texts: Record<string, string> = {
      brilliant: '精彩',
      great: '很棒',
      best: '最佳',
      excellent: '优秀',
      good: '不错',
      book: '理论',
      inaccuracy: '不精确',
      mistake: '失误',
      miss: '错失',
      blunder: '严重失误'
    }
    return texts[type] || type
  }
}

export default GameReview