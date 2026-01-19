import React, { useEffect, useState } from 'react'
import { useGameStore } from '../store/gameStore'
import { useNavigate } from 'react-router-dom'
import ChessBoard from '../components/ChessBoard'
import GameControls from '../components/GameControls'
import CoachPanel from '../components/CoachPanel'
import MoveList from '../components/MoveList'
import AccuracyDisplay from '../components/AccuracyDisplay'
import EnginePanel from '../components/EnginePanel'
import EvaluationGraph from '../components/EvaluationGraph'
import MoveClassificationStats from '../components/MoveClassificationStats'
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
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-600 border-t-transparent mx-auto mb-6"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">正在分析对局</h3>
            <p className="text-gray-600 mb-4">使用 Stockfish 引擎深度分析中...</p>
            <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
              <div className="bg-green-600 h-full rounded-full animate-pulse" style={{ width: '75%' }}></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">预计还需要几秒钟</p>
          </div>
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
      <div className="min-h-screen bg-gray-100">
        {/* Chess.com 风格的概览页面 */}
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">对局分析</h1>
                <p className="text-gray-600 mt-1">深度分析报告 • {analysis.moves.length} 步</p>
              </div>
              <button
                onClick={() => setShowOverview(false)}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors shadow-md"
              >
                开始复盘 →
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 准确度显示 - 占据更大空间 */}
            <div className="lg:col-span-2">
              <AccuracyDisplay analysis={analysis} />
            </div>

            {/* 对局信息卡片 */}
            <div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  对局信息
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">开局:</span>
                    <span className="font-semibold text-blue-600">{analysis.openingName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">总步数:</span>
                    <span className="font-semibold">{analysis.moves.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">关键步:</span>
                    <span className="font-semibold text-orange-600">{analysis.keyMoves.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">理论步数:</span>
                    <span className="font-semibold text-green-600">{analysis.lastBookMove || 0}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 走法分类统计 */}
          <div className="mt-6">
            <MoveClassificationStats analysis={analysis} />
          </div>

          {/* 局势图表 */}
          <div className="mt-6">
            <EvaluationGraph />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Chess.com 风格的分析界面顶部栏 */}
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-full mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <button
              onClick={() => setShowOverview(true)}
              className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              返回概览
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600 bg-blue-50 px-3 py-1 rounded-full">
                关键步模式 - 快速跳转到重要位置
              </div>
              <div className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                快捷键: ← → 上下步 | Shift+← → 关键步 | 空格 下一步
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 主分析区域 */}
      <div className="max-w-full mx-auto px-4 py-4">
        <div className="grid grid-cols-12 gap-4 h-full">
          {/* 左侧：棋盘区域 (7列) */}
          <div className="col-span-7">
            <ChessBoard />
            <div className="mt-4">
              <GameControls />
            </div>
          </div>

          {/* 右侧：分析面板 (5列) */}
          <div className="col-span-5 space-y-4">
            {/* 引擎分析面板 */}
            <EnginePanel />
            
            {/* 教练面板 */}
            <CoachPanel />
            
            {/* 走法列表 */}
            <MoveList />
          </div>
        </div>
      </div>
    </div>
  )

  function getClassificationColor(type: string): string {
    const colors: Record<string, string> = {
      brilliant: '#1e40af',
      great: '#059669',
      best: '#10b981',
      excellent: '#34d399',
      good: '#6ee7b7',
      book: '#9ca3af',
      inaccuracy: '#fbbf24',
      mistake: '#f59e0b',
      miss: '#ef4444',
      blunder: '#dc2626'
    }
    return colors[type] || '#6b7280'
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