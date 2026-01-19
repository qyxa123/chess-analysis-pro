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

  // 获取优势描述
  const getAdvantageText = (evalValue: number): string => {
    const abs = Math.abs(evalValue)
    if (abs >= 3) return evalValue > 0 ? '白方大优' : '黑方大优'
    if (abs >= 1.5) return evalValue > 0 ? '白方优势' : '黑方优势'
    if (abs >= 0.5) return evalValue > 0 ? '白方略优' : '黑方略优'
    return '均势'
  }

  return (
    <div className="flex flex-col items-center">
      {/* Chess.com 风格的评估条 */}
      <div className="w-10 bg-gray-800 rounded-lg h-96 relative overflow-hidden shadow-lg border-2 border-gray-300">
        {/* 白方区域 */}
        <div 
          className="absolute bottom-0 left-0 right-0 bg-white transition-all duration-700 ease-out"
          style={{ height: `${whitePercentage}%` }}
        />
        
        {/* 黑方区域 */}
        <div 
          className="absolute top-0 left-0 right-0 bg-gray-800 transition-all duration-700 ease-out"
          style={{ height: `${blackPercentage}%` }}
        />

        {/* 评估值显示 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`
            px-2 py-1 rounded-md text-xs font-bold transform -rotate-90 whitespace-nowrap shadow-sm
            ${evaluation > 0.3 ? 'bg-gray-800 text-white' : 
              evaluation < -0.3 ? 'bg-white text-gray-800 border border-gray-300' : 
              'bg-gray-600 text-white'}
          `}>
            {evalText}
          </div>
        </div>

        {/* 中心线 */}
        <div className="absolute left-0 right-0 h-0.5 bg-gray-500 shadow-sm" style={{ top: '50%' }} />
        
        {/* 刻度线 */}
        {[-2, -1, 1, 2].map(value => {
          const position = ((value + 5) / 10) * 100
          return (
            <div
              key={value}
              className="absolute left-0 right-0 h-px bg-gray-400 opacity-50"
              style={{ top: `${100 - position}%` }}
            />
          )
        })}
      </div>

      {/* 优势文字描述 */}
      <div className="mt-3 text-center">
        <div className={`text-xs font-semibold px-2 py-1 rounded-full ${
          evaluation > 1 ? 'bg-green-100 text-green-800' :
          evaluation > 0.3 ? 'bg-green-50 text-green-700' :
          evaluation < -1 ? 'bg-red-100 text-red-800' :
          evaluation < -0.3 ? 'bg-red-50 text-red-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {getAdvantageText(evaluation)}
        </div>
      </div>

      {/* 数值显示 */}
      <div className="mt-2 text-center">
        <div className={`text-lg font-mono font-bold ${
          evaluation > 0.5 ? 'text-green-600' : 
          evaluation < -0.5 ? 'text-red-600' : 'text-gray-600'
        }`}>
          {evalText}
        </div>
        <div className="text-xs text-gray-500">评估值</div>
      </div>
    </div>
  )
}

export default EvaluationBar