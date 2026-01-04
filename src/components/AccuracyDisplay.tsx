import React from 'react'
import { GameAnalysis } from '../store/gameStore'
import { getAccuracyGrade, getGradeColor } from '../utils/helpers'

interface AccuracyDisplayProps {
  analysis: GameAnalysis
}

const AccuracyDisplay: React.FC<AccuracyDisplayProps> = ({ analysis }) => {
  const whiteGrade = getAccuracyGrade(analysis.whiteAccuracy)
  const blackGrade = getAccuracyGrade(analysis.blackAccuracy)

  const getAccuracyColor = (accuracy: number): string => {
    if (accuracy >= 95) return 'bg-green-500'
    if (accuracy >= 90) return 'bg-green-400'
    if (accuracy >= 85) return 'bg-blue-500'
    if (accuracy >= 80) return 'bg-blue-400'
    if (accuracy >= 75) return 'bg-yellow-500'
    if (accuracy >= 70) return 'bg-yellow-400'
    if (accuracy >= 65) return 'bg-orange-500'
    if (accuracy >= 60) return 'bg-orange-400'
    return 'bg-red-500'
  }

  const getPerformanceText = (accuracy: number): string => {
    if (accuracy >= 95) return '卓越'
    if (accuracy >= 90) return '优秀'
    if (accuracy >= 85) return '良好'
    if (accuracy >= 80) return '不错'
    if (accuracy >= 75) return '一般'
    if (accuracy >= 70) return '需要改进'
    if (accuracy >= 65) return '较差'
    if (accuracy >= 60) return '很差'
    return '极差'
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4 text-center">对局表现</h3>
      
      <div className="grid grid-cols-2 gap-6">
        {/* 白方准确度 */}
        <div className="text-center">
          <div className="mb-3">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {analysis.whiteAccuracy}%
            </div>
            <div className={`text-lg font-bold ${getGradeColor(whiteGrade)}`}>
              {whiteGrade}
            </div>
          </div>
          
          {/* 准确度条 */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${getAccuracyColor(analysis.whiteAccuracy)}`}
              style={{ width: `${analysis.whiteAccuracy}%` }}
            />
          </div>
          
          <div className="text-sm text-gray-600 mb-2">白方</div>
          <div className="text-xs text-gray-500">
            {getPerformanceText(analysis.whiteAccuracy)}
          </div>
        </div>

        {/* 黑方准确度 */}
        <div className="text-center">
          <div className="mb-3">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {analysis.blackAccuracy}%
            </div>
            <div className={`text-lg font-bold ${getGradeColor(blackGrade)}`}>
              {blackGrade}
            </div>
          </div>
          
          {/* 准确度条 */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div 
              className={`h-3 rounded-full transition-all duration-500 ${getAccuracyColor(analysis.blackAccuracy)}`}
              style={{ width: `${analysis.blackAccuracy}%` }}
            />
          </div>
          
          <div className="text-sm text-gray-600 mb-2">黑方</div>
          <div className="text-xs text-gray-500">
            {getPerformanceText(analysis.blackAccuracy)}
          </div>
        </div>
      </div>

      {/* 对比分析 */}
      <div className="mt-6 pt-4 border-t">
        <div className="text-center">
          {analysis.whiteAccuracy > analysis.blackAccuracy ? (
            <div className="text-sm text-green-600">
              白方表现更好 (+{(analysis.whiteAccuracy - analysis.blackAccuracy).toFixed(1)}%)
            </div>
          ) : analysis.blackAccuracy > analysis.whiteAccuracy ? (
            <div className="text-sm text-green-600">
              黑方表现更好 (+{(analysis.blackAccuracy - analysis.whiteAccuracy).toFixed(1)}%)
            </div>
          ) : (
            <div className="text-sm text-gray-600">
              双方表现相当
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AccuracyDisplay