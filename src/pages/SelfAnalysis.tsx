import React from 'react'
import { useGameStore } from '../store/gameStore'
import { useNavigate } from 'react-router-dom'
import ChessBoard from '../components/ChessBoard'
import EnginePanel from '../components/EnginePanel'
import MoveList from '../components/MoveList'
import EvaluationBar from '../components/EvaluationBar'
import GameControls from '../components/GameControls'
import useKeyboardShortcuts from '../hooks/useKeyboardShortcuts'

const SelfAnalysis: React.FC = () => {
  const { game } = useGameStore()
  const navigate = useNavigate()

  // 启用键盘快捷键
  useKeyboardShortcuts()

  if (!game) {
    navigate('/')
    return null
  }

  return (
    <div className="h-full">
      <div className="grid grid-cols-12 gap-4 h-full">
        {/* 左侧：评估条 */}
        <div className="col-span-1">
          <EvaluationBar />
        </div>

        {/* 中间：棋盘 */}
        <div className="col-span-6">
          <ChessBoard />
          <div className="mt-4">
            <GameControls showAnalysisControls />
          </div>
        </div>

        {/* 右侧：分析面板 */}
        <div className="col-span-5 space-y-4">
          <EnginePanel />
          <MoveList />
        </div>
      </div>
    </div>
  )
}

export default SelfAnalysis