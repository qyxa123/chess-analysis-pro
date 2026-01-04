import React, { useState } from 'react'
import { useGameStore } from '../store/gameStore'
import SettingsPanel from './SettingsPanel'

interface GameControlsProps {
  showAnalysisControls?: boolean
}

const GameControls: React.FC<GameControlsProps> = ({ showAnalysisControls = false }) => {
  const { 
    analysis, 
    currentMoveIndex, 
    setCurrentMoveIndex, 
    nextKeyMove, 
    previousKeyMove,
    settings,
    updateSettings
  } = useGameStore()
  
  const [showSettings, setShowSettings] = useState(false)

  if (!analysis) return null

  const totalMoves = analysis.moves.length
  const isAtStart = currentMoveIndex === 0
  const isAtEnd = currentMoveIndex >= totalMoves

  const goToStart = () => setCurrentMoveIndex(0)
  const goToEnd = () => setCurrentMoveIndex(totalMoves)
  const goToPrevious = () => setCurrentMoveIndex(Math.max(0, currentMoveIndex - 1))
  const goToNext = () => setCurrentMoveIndex(Math.min(totalMoves, currentMoveIndex + 1))

  return (
    <div className="bg-white rounded-lg shadow">
      {/* 主要控制按钮 */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-center space-x-1">
          <button
            onClick={goToStart}
            disabled={isAtStart}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="回到开始"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414zm-6 0a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L5.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          <button
            onClick={previousKeyMove}
            className="p-2 rounded hover:bg-blue-100 text-blue-600 transition-colors"
            title="上一个关键步"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          
          <button
            onClick={goToPrevious}
            disabled={isAtStart}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="上一步"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          
          <div className="px-4 py-2 bg-gray-100 rounded-md min-w-20 text-center text-sm font-mono">
            {currentMoveIndex} / {totalMoves}
          </div>
          
          <button
            onClick={goToNext}
            disabled={isAtEnd}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="下一步"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          
          <button
            onClick={nextKeyMove}
            className="p-2 rounded hover:bg-green-100 text-green-600 transition-colors"
            title="下一个关键步"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          
          <button
            onClick={goToEnd}
            disabled={isAtEnd}
            className="p-2 rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="到结尾"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
              <path fillRule="evenodd" d="M4.293 15.707a1 1 0 010-1.414L8.586 10 4.293 5.707a1 1 0 011.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>

          <div className="ml-4 border-l pl-4">
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 rounded hover:bg-gray-100 transition-colors"
              title="设置"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* 快速设置 */}
      <div className="p-3 bg-gray-50">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-1">
              <input
                type="checkbox"
                checked={settings.showBestMove}
                onChange={(e) => updateSettings({ showBestMove: e.target.checked })}
                className="rounded"
              />
              <span>最佳走法</span>
            </label>
            
            <label className="flex items-center space-x-1">
              <input
                type="checkbox"
                checked={settings.showMoveClassification}
                onChange={(e) => updateSettings({ showMoveClassification: e.target.checked })}
                className="rounded"
              />
              <span>走法分类</span>
            </label>
          </div>
          
          <div className="flex items-center space-x-2">
            <span>视角:</span>
            <select
              value={settings.reviewAs}
              onChange={(e) => updateSettings({ reviewAs: e.target.value as 'white' | 'black' | 'both' })}
              className="border rounded px-2 py-1 text-xs"
            >
              <option value="white">白方</option>
              <option value="black">黑方</option>
              <option value="both">双方</option>
            </select>
          </div>
        </div>
      </div>

      {/* 分析控制（仅在自助分析模式显示） */}
      {showAnalysisControls && (
        <div className="p-3 border-t bg-gray-50">
          <div className="flex items-center justify-between text-xs">
            <span>引擎深度:</span>
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="10"
                max="25"
                value={settings.engineStrength}
                onChange={(e) => updateSettings({ engineStrength: parseInt(e.target.value) })}
                className="w-20"
              />
              <span className="w-8 text-center">{settings.engineStrength}</span>
            </div>
          </div>
        </div>
      )}

      {/* 设置面板 */}
      <SettingsPanel 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
    </div>
  )
}

export default GameControls