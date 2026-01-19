import React, { useState } from 'react'
import { useGameStore } from '../store/gameStore'
import RetryPanel from './RetryPanel'

const CoachPanel: React.FC = () => {
  const { analysis, currentMoveIndex, settings } = useGameStore()
  const [showFollowUp, setShowFollowUp] = useState(false)
  const [showRetry, setShowRetry] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [expandedSection, setExpandedSection] = useState<string | null>('explanation')

  if (!analysis || currentMoveIndex === 0) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mr-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">AI 教练分析</h3>
              <p className="text-xs text-gray-600">选择走法查看详细解释</p>
            </div>
          </div>
        </div>
        <div className="p-6 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-gray-600">选择一个走法开始分析</p>
          <p className="text-sm text-gray-500 mt-2">AI教练将为您提供专业的走法解释和建议</p>
        </div>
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

  const getClassificationIcon = (type: string): string => {
    const icons: Record<string, string> = {
      brilliant: '⭐',
      great: '🎯',
      best: '✅',
      excellent: '👍',
      good: '👌',
      book: '📖',
      inaccuracy: '⚠️',
      mistake: '❌',
      miss: '😞',
      blunder: '💥'
    }
    return icons[type] || '○'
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
  }

  const canRetry = currentMove && 
    settings.showRetryOption && 
    (currentMove.classification.type === 'mistake' || 
     currentMove.classification.type === 'blunder' ||
     currentMove.classification.type === 'inaccuracy')

  const getClassificationColor = (type: string): string => {
    const colors: Record<string, string> = {
      brilliant: 'from-blue-600 to-blue-700',
      great: 'from-green-600 to-green-700',
      best: 'from-green-500 to-green-600',
      excellent: 'from-green-400 to-green-500',
      good: 'from-green-300 to-green-400',
      book: 'from-gray-600 to-gray-700',
      inaccuracy: 'from-yellow-600 to-yellow-700',
      mistake: 'from-orange-600 to-orange-700',
      miss: 'from-red-500 to-red-600',
      blunder: 'from-red-600 to-red-700'
    }
    return colors[type] || 'from-gray-600 to-gray-700'
  }

  const getClassificationBg = (type: string): string => {
    const colors: Record<string, string> = {
      brilliant: 'bg-blue-50 border-blue-200',
      great: 'bg-green-50 border-green-200',
      best: 'bg-green-50 border-green-200',
      excellent: 'bg-green-50 border-green-200',
      good: 'bg-green-50 border-green-200',
      book: 'bg-gray-50 border-gray-200',
      inaccuracy: 'bg-yellow-50 border-yellow-200',
      mistake: 'bg-orange-50 border-orange-200',
      miss: 'bg-red-50 border-red-200',
      blunder: 'bg-red-50 border-red-200'
    }
    return colors[type] || 'bg-gray-50 border-gray-200'
  }

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Chess.com 风格的标题栏 */}
      <div className={`p-4 bg-gradient-to-r ${getClassificationColor(currentMove.classification.type)}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-3xl mr-3">
              {getClassificationIcon(currentMove.classification.type)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {getClassificationText(currentMove.classification.type)}
              </h3>
              <p className="text-sm text-white text-opacity-90">
                走法: <span className="font-mono font-bold">{currentMove.move}</span>
              </p>
            </div>
          </div>
          
          {/* 评估值显示 */}
          <div className="text-right">
            <div className="text-2xl font-bold text-white">
              {currentMove.evaluation > 0 ? '+' : ''}{currentMove.evaluation.toFixed(2)}
            </div>
            <div className="text-xs text-white text-opacity-80">局面评估</div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {/* 主要解释 - 可折叠 */}
        <div className={`border rounded-lg overflow-hidden ${getClassificationBg(currentMove.classification.type)}`}>
          <button
            onClick={() => toggleSection('explanation')}
            className="w-full p-3 flex items-center justify-between hover:bg-opacity-50 transition-colors"
          >
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span className="font-semibold text-gray-800">教练解释</span>
            </div>
            <svg 
              className={`w-5 h-5 text-gray-600 transition-transform ${expandedSection === 'explanation' ? 'transform rotate-180' : ''}`}
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
          
          {expandedSection === 'explanation' && (
            <div className="px-3 pb-3">
              <p className="text-gray-800 leading-relaxed">
                {currentMove.classification.explanation || 
                 `这是一个${getClassificationText(currentMove.classification.type)}的走法。`}
              </p>
              
              {/* 音频控制 */}
              {settings.enableAudio && (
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
                  className="mt-3 px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded-md text-sm hover:bg-gray-50 transition-colors flex items-center"
                >
                  {isPlaying ? (
                    <>
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      停止朗读
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                      </svg>
                      朗读解释
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>

        {/* 最佳走法建议 */}
        {currentMove.classification.bestMove && currentMove.classification.type !== 'best' && (
          <div className="border border-blue-200 rounded-lg overflow-hidden bg-blue-50">
            <button
              onClick={() => toggleSection('bestMove')}
              className="w-full p-3 flex items-center justify-between hover:bg-blue-100 transition-colors"
            >
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold text-blue-800">更好的选择</span>
              </div>
              <svg 
                className={`w-5 h-5 text-blue-600 transition-transform ${expandedSection === 'bestMove' ? 'transform rotate-180' : ''}`}
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            
            {expandedSection === 'bestMove' && (
              <div className="px-3 pb-3">
                <div className="bg-white rounded-md p-3 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-blue-700">引擎推荐:</span>
                    <span className="font-mono font-bold text-blue-900">{currentMove.classification.bestMove}</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    这个走法能够更好地保持局面优势，避免不必要的损失。
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 威胁分析 */}
        {currentMove.threats && currentMove.threats.length > 0 && (
          <div className="border border-red-200 rounded-lg overflow-hidden bg-red-50">
            <button
              onClick={() => toggleSection('threats')}
              className="w-full p-3 flex items-center justify-between hover:bg-red-100 transition-colors"
            >
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-red-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold text-red-800">威胁分析</span>
                <span className="ml-2 px-2 py-0.5 bg-red-200 text-red-800 text-xs rounded-full">
                  {currentMove.threats.length}
                </span>
              </div>
              <svg 
                className={`w-5 h-5 text-red-600 transition-transform ${expandedSection === 'threats' ? 'transform rotate-180' : ''}`}
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            
            {expandedSection === 'threats' && (
              <div className="px-3 pb-3 space-y-2">
                {currentMove.threats.map((threat, index) => (
                  <div key={index} className="bg-white rounded-md p-3 border border-red-200">
                    <div className="flex items-start">
                      <span className="text-red-500 mr-2 mt-0.5 font-bold">{index + 1}.</span>
                      <span className="text-sm text-red-800">{threat}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 后续变化 */}
        {currentMove.followUp && currentMove.followUp.length > 0 && (
          <div className="border border-green-200 rounded-lg overflow-hidden bg-green-50">
            <button
              onClick={() => toggleSection('followUp')}
              className="w-full p-3 flex items-center justify-between hover:bg-green-100 transition-colors"
            >
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-700" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M3.293 14.707a1 1 0 010-1.414L6.586 10 3.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold text-green-800">后续变化</span>
                <span className="ml-2 px-2 py-0.5 bg-green-200 text-green-800 text-xs rounded-full">
                  {currentMove.followUp.length}
                </span>
              </div>
              <svg 
                className={`w-5 h-5 text-green-600 transition-transform ${expandedSection === 'followUp' ? 'transform rotate-180' : ''}`}
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            
            {expandedSection === 'followUp' && (
              <div className="px-3 pb-3 space-y-2">
                {currentMove.followUp.map((line, index) => (
                  <div key={index} className="bg-white rounded-md p-3 border border-green-200">
                    <div className="flex items-start">
                      <span className="text-green-600 mr-2 font-semibold text-sm">变例 {index + 1}:</span>
                      <span className="text-sm font-mono text-green-800">{line}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 关键步标记 */}
        {currentMove.isKeyMove && (
          <div className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-300 rounded-lg">
            <div className="flex items-center">
              <span className="text-2xl mr-2">⭐</span>
              <div>
                <div className="font-semibold text-yellow-800">关键步</div>
                <p className="text-sm text-yellow-700 mt-1">
                  这一步对局面产生了重要影响，值得仔细研究
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Retry 按钮 */}
        {canRetry && (
          <button
            onClick={() => setShowRetry(true)}
            className="w-full p-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-md flex items-center justify-center font-semibold"
          >
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
            </svg>
            重试这一步 - 找到更好的走法
          </button>
        )}
      </div>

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