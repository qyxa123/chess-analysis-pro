import React from 'react'

interface EvaluationBarProps {
  evaluation: number
}

const EvaluationBar: React.FC<EvaluationBarProps> = ({ evaluation }) => {
  // 将评估值转换为百分比 (-5 到 +5 映射到 0% 到 100%)
  const getPercentage = (evalValue: number): number => {
    const clamped = Math.max(-5, Math.min(5, evalValue))
    return ((clamped + 5) / 10) * 100
  }

  const percentage = getPercentage(evaluation)
  const whitePercentage = percentage
  const blackPercentage = 100 - percentage

  // 获取评估文本
  const getEvalText = (evalValue: number): string => {
    if (Math.abs(evalValue) >= 10) {
      return evalValue > 0 ? 'M' : '-M' // 将杀
    }
    if (evalValue > 0) {
      return `+${evalValue.toFixed(1)}`
    }
    return evalValue.toFixed(1)
  }

  const evalText = getEvalText(evaluation)

  return (
    <div className="w-8 bg-gray-800 rounded-lg h-full min-h-96 relative overflow-hidden">
      {/* 白方区域 */}
      <div 
        className="absolute bottom-0 left-0 right-0 bg-white transition-all duration-500 ease-out"
        style={{ height: `${whitePercentage}%` }}
      />
      
      {/* 黑方区域 */}
      <div 
        className="absolute top-0 left-0 right-0 bg-gray-800 transition-all duration-500 ease-out"
        style={{ height: `${blackPercentage}%` }}
      />

      {/* 评估值显示 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`
          px-1 py-0.5 rounded text-xs font-bold transform -rotate-90 whitespace-nowrap
          ${evaluation > 0.5 ? 'bg-gray-800 text-white' : 
            evaluation < -0.5 ? 'bg-white text-gray-800' : 
            'bg-gray-600 text-white'}
        `}>
          {evalText}
        </div>
      </div>

      {/* 中心线 */}
      <div className="absolute left-0 right-0 h-0.5 bg-gray-400" style={{ top: '50%' }} />
    </div>
  )
}

export default EvaluationBar