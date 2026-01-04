import React, { useState } from 'react'
import { useGameStore } from '../store/gameStore'
import RetryPanel from './RetryPanel'

const CoachPanel: React.FC = () => {
  const { analysis, currentMoveIndex, settings } = useGameStore()
  const [showFollowUp, setShowFollowUp] = useState(false)
  const [showRetry, setShowRetry] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  if (!analysis || currentMoveIndex === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center mb-4">
          {settings.showCoachAvatar && (
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white font-bold">教练</span>
            </div>
          )}
          <h3 className="text-lg font-semibold">虚拟教练</h3>
        </div>
        <p className="text-gray-600">选择一个走法开始分析...</p>
      </div>
    )
  }

  const currentMove = analysis.moves[currentMoveIndex - 1]
  if (!currentMove) return null

  const getClassificationText = (type: string): string => {
    const texts: Record<string, string> = {
      brilliant: '精彩！',
      great: '很棒！',
      best: '最佳',
      excellent: '优秀',
      good: '不错',
      book: '理论',
      inaccuracy: '不够精确',
      mistake: '失误',
      miss: '错失机会',
      blunder: '严重失误'
    }
    return texts[type] || type
  }

  const speakText = (text: string) => {
    if (!settings.enableAudio || !('speechSynthesis' in window)) return
    
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = settings.speechRate
    utterance.lang = 'zh-CN'
    speechSynthesis.speak(utterance)
  }

  const handleRetrySuccess = (move: string) => {
    setShowRetry(false)
    // 可以在这里添加成功反馈
  }

  const canRetry = currentMove && 
    settings.showRetryOption && 
    (currentMove.classification.type === 'mistake' || 
     currentMove.classification.type === 'blunder' ||
     currentMove.classification.type === 'inaccuracy')

  const getClassificationColor = (type: string): string => {
    const colors: Record<string, string> = {
      brilliant: 'text-blue-600',
      great: 'text-green-600',
      best: 'text-green-500',
      excellent: 'text-green-400',
      good: 'text-green-300',
      book: 'text-gray-600',
      inaccuracy: 'text-yellow-600',
      mistake: 'text-orange-600',
      miss: 'text-red-500',
      blunder: 'text-red-600'
    }
    return colors[type] || 'text-gray-600'
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center mb-4">
        {settings.showCoachAvatar && (
          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-3">
            <span className="text-white font-bold">教练</span>
          </div>
        )}
        <h3 className="text-lg font-semibold">虚拟教练</h3>
      </div>

      {/* 走法分类 */}
      <div className="mb-4">
        <span className={`text-lg font-bold ${getClassificationColor(currentMove.classification.type)}`}>
          {getClassificationText(currentMove.classification.type)}
        </span>
        <span className="ml-2 text-sm text-gray-600">
          走法: {currentMove.move}
        </span>
      </div>

      {/* 评估值 */}
      <div className="mb-4">
        <div className="text-sm text-gray-600">
          局面评估: {currentMove.evaluation > 0 ? '+' : ''}{currentMove.evaluation.toFixed(2)}
        </div>
      </div>

      {/* 教练解释 */}
      <div className="mb-4">
        <p className="text-gray-800">
          {currentMove.classification.explanation || 
           `这是一个${getClassificationText(currentMove.classification.type)}的走法。`}
        </p>
      </div>

      {/* 威胁信息 */}
      {currentMove.threats && currentMove.threats.length > 0 && (
        <div className="mb-4">
          <h4 className="font-semibold text-red-600 mb-2">⚠️ 威胁分析:</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            {currentMove.threats.map((threat, index) => (
              <li key={index} className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>{threat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 最佳走法建议 */}
      {currentMove.classification.bestMove && 
       currentMove.classification.type !== 'best' && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-1">更好的选择:</h4>
          <p className="text-sm text-blue-700">
            {currentMove.classification.bestMove}
          </p>
        </div>
      )}

      {/* 后续变化 */}
      {currentMove.followUp && currentMove.followUp.length > 0 && (
        <div className="mb-4">
          <button
            onClick={() => setShowFollowUp(!showFollowUp)}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
          >
            {showFollowUp ? '隐藏后续' : '显示后续'}
          </button>
          
          {showFollowUp && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <h4 className="font-semibold mb-2">可能的后续:</h4>
              <div className="text-sm text-gray-700 space-y-1">
                {currentMove.followUp.map((line, index) => (
                  <div key={index}>{line}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Retry 按钮 */}
      {canRetry && (
        <div className="mb-4">
          <button
            onClick={() => setShowRetry(true)}
            className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 text-sm mr-2"
          >
            重试这一步
          </button>
          <span className="text-xs text-gray-500">
            尝试找到更好的走法
          </span>
        </div>
      )}

      {/* 音频控制 */}
      {settings.enableAudio && (
        <div className="mb-4">
          <button
            onClick={() => {
              if (isPlaying) {
                speechSynthesis.cancel()
                setIsPlaying(false)
              } else {
                speakText(currentMove.classification.explanation || '')
                setIsPlaying(true)
              }
            }}
            className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200"
          >
            {isPlaying ? '🔇 停止' : '🔊 朗读'}
          </button>
        </div>
      )}

      {/* 关键步标记 */}
      {currentMove.isKeyMove && (
        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center">
            <span className="text-yellow-600 mr-2">⭐</span>
            <span className="text-sm font-semibold text-yellow-800">关键步</span>
          </div>
          <p className="text-sm text-yellow-700 mt-1">
            这一步对局面产生了重要影响
          </p>
        </div>
      )}

      {/* Retry 面板 */}
      {showRetry && (
        <RetryPanel
          onClose={() => setShowRetry(false)}
          onSuccess={handleRetrySuccess}
        />
      )}
    </div>
  )
}

export default CoachPanel