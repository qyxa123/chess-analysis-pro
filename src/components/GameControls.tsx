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
      {/* Chess.com 风格的主要控制按钮 */}
      <div className="p-4">
        <div className="flex items-center justify-center space-x-2">
          {/* 回到开始 */}
          <button
            onClick={goToStart}
            disabled={isAtStart}
            className="p-3 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border border-gray-200"
            title="回到开始 (Home)"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414zm-6 0a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L5.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          {/* 上一个关键步 */}
          <button
            onClick={previousKeyMove}
            className="p-3 rounded-lg hover:bg-orange-100 text-orange-600 transition-colors border border-orange-200 font-semibold"
            title="上一个关键步 (Shift + ←)"
          >
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-xs">关键</span>
            </div>
          </button>
          
          {/* 上一步 */}
          <button
            onClick={goToPrevious}
            disabled={isAtStart}
            className="p-3 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border border-gray-200"
            title="上一步 (←)"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          
          {/* 步数显示 */}
          <div className="px-6 py-3 bg-gray-100 rounded-lg min-w-24 text-center border border-gray-200">
            <div className="text-lg font-mono font-bold text-gray-900">
              {currentMoveIndex}
            </div>
            <div className="text-xs text-gray-500">
              / {totalMoves}
            </div>
          </div>
          
          {/* 下一步 */}
          <button
            onClick={goToNext}
            disabled={isAtEnd}
            className="p-3 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border border-gray-200"
            title="下一步 (→)"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          
          {/* 下一个关键步 */}
          <button
            onClick={nextKeyMove}
            className="p-3 rounded-lg hover:bg-green-100 text-green-600 transition-colors border border-green-200 font-semibold"
            title="下一个关键步 (Shift + →)"
          >
            <div className="flex items-center space-x-1">
              <span className="text-xs">关键</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </button>
          
          {/* 到结尾 */}
          <button
            onClick={goToEnd}
            disabled={isAtEnd}
            className="p-3 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors border border-gray-200"
            title="到结尾 (End)"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
              <path fillRule="evenodd" d="M4.293 15.707a1 1 0 010-1.414L8.586 10 4.293 5.707a1 1 0 011.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>

          {/* 设置按钮 */}
          <div className="ml-4 border-l border-gray-200 pl-4">
            <button
              onClick={() => setShowSettings(true)}
              className="p-3 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
              title="设置"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Chess.com 风格的快速设置栏 */}
      <div className="px-4 py-3 bg-gray-50 border-t rounded-b-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={settings.showBestMove}
                onChange={(e) => updateSettings({ showBestMove: e.target.checked })}
                className="rounded border-gray-300 text-green-600 focus:ring-green-500"
              />
              <span className="text-gray-700">显示最佳走法</span>
            </label>
            
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={settings.showMoveClassification}
                onChange={(e) => updateSettings({ showMoveClassification: e.target.checked })}
                className="rounded border-gray-300 text-green-600 focus:ring-green-500"
              />
              <span className="text-gray-700">走法分类标记</span>
            </label>

            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                checked={settings.enableAudio}
                onChange={(e) => updateSettings({ enableAudio: e.target.checked })}
                className="rounded border-gray-300 text-green-600 focus:ring-green-500"
              />
              <span className="text-gray-700">语音解说</span>
            </label>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-600">棋盘视角:</span>
              <select
                value={settings.reviewAs}
                onChange={(e) => updateSettings({ reviewAs: e.target.value as 'white' | 'black' | 'both' })}
                className="border border-gray-300 rounded px-3 py-1 text-sm bg-white focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                <option value="white">白方</option>
                <option value="black">黑方</option>
                <option value="both">自动翻转</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 分析控制（仅在自助分析模式显示） */}
      {showAnalysisControls && (
        <div className="px-4 py-3 border-t bg-blue-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm">
              <span className="text-gray-700 font-medium">引擎设置:</span>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">深度:</span>
                <input
                  type="range"
                  min="10"
                  max="25"
                  value={settings.engineStrength}
                  onChange={(e) => updateSettings({ engineStrength: parseInt(e.target.value) })}
                  className="w-20 accent-green-600"
                />
                <span className="w-8 text-center font-mono text-sm font-semibold">{settings.engineStrength}</span>
              </div>
            </div>
            
            <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm font-medium">
              重新分析
            </button>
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