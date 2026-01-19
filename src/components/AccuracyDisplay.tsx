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
    if (accuracy >= 95) return '卓越表现'
    if (accuracy >= 90) return '优秀表现'
    if (accuracy >= 85) return '良好表现'
    if (accuracy >= 80) return '不错表现'
    if (accuracy >= 75) return '一般表现'
    if (accuracy >= 70) return '需要改进'
    if (accuracy >= 65) return '较差表现'
    if (accuracy >= 60) return '很差表现'
    return '极差表现'
  }

  const getAccuracyBorderColor = (accuracy: number): string => {
    if (accuracy >= 95) return 'border-green-500'
    if (accuracy >= 90) return 'border-green-400'
    if (accuracy >= 85) return 'border-blue-500'
    if (accuracy >= 80) return 'border-blue-400'
    if (accuracy >= 75) return 'border-yellow-500'
    if (accuracy >= 70) return 'border-yellow-400'
    if (accuracy >= 65) return 'border-orange-500'
    if (accuracy >= 60) return 'border-orange-400'
    return 'border-red-500'
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Chess.com 风格的标题栏 */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-4">
        <h3 className="text-xl font-bold text-center flex items-center justify-center">
          <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
          </svg>
          对局表现分析
        </h3>
        <p className="text-center text-green-100 text-sm mt-1">基于引擎分析的准确度评估</p>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-2 gap-8">
          {/* 白方准确度 */}
          <div className="text-center">
            <div className="mb-4">
              <div className="relative">
                {/* 大圆环显示 */}
                <div className="w-24 h-24 mx-auto relative">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    {/* 背景圆环 */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    {/* 进度圆环 */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke={getAccuracyColor(analysis.whiteAccuracy).replace('bg-', '')}
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - analysis.whiteAccuracy / 100)}`}
                      className="transition-all duration-1000 ease-out"
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* 中心数字 */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {analysis.whiteAccuracy}
                      </div>
                      <div className="text-xs text-gray-500">%</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 等级显示 */}
              <div className={`inline-block px-4 py-2 rounded-full text-lg font-bold border-2 ${getAccuracyBorderColor(analysis.whiteAccuracy)} ${getGradeColor(whiteGrade)} bg-white`}>
                {whiteGrade}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 bg-white rounded border-2 border-gray-800"></div>
                <span className="text-lg font-semibold text-gray-800">白方</span>
              </div>
              <div className="text-sm text-gray-600">
                {getPerformanceText(analysis.whiteAccuracy)}
              </div>
            </div>
          </div>

          {/* 黑方准确度 */}
          <div className="text-center">
            <div className="mb-4">
              <div className="relative">
                {/* 大圆环显示 */}
                <div className="w-24 h-24 mx-auto relative">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    {/* 背景圆环 */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    {/* 进度圆环 */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke={getAccuracyColor(analysis.blackAccuracy).replace('bg-', '')}
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - analysis.blackAccuracy / 100)}`}
                      className="transition-all duration-1000 ease-out"
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* 中心数字 */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">
                        {analysis.blackAccuracy}
                      </div>
                      <div className="text-xs text-gray-500">%</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 等级显示 */}
              <div className={`inline-block px-4 py-2 rounded-full text-lg font-bold border-2 ${getAccuracyBorderColor(analysis.blackAccuracy)} ${getGradeColor(blackGrade)} bg-white`}>
                {blackGrade}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 bg-gray-800 rounded"></div>
                <span className="text-lg font-semibold text-gray-800">黑方</span>
              </div>
              <div className="text-sm text-gray-600">
                {getPerformanceText(analysis.blackAccuracy)}
              </div>
            </div>
          </div>
        </div>

        {/* 对比分析和统计 */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {Math.abs(analysis.whiteAccuracy - analysis.blackAccuracy).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">准确度差距</div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {((analysis.whiteAccuracy + analysis.blackAccuracy) / 2).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-600">平均准确度</div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600 mb-1">
                {analysis.whiteAccuracy > analysis.blackAccuracy ? '白方' : 
                 analysis.blackAccuracy > analysis.whiteAccuracy ? '黑方' : '平局'}
              </div>
              <div className="text-sm text-gray-600">表现更佳</div>
            </div>
          </div>
          
          {/* 表现对比文字 */}
          <div className="mt-4 text-center">
            {analysis.whiteAccuracy > analysis.blackAccuracy ? (
              <div className="text-sm bg-green-100 text-green-800 px-4 py-2 rounded-full inline-block">
                <span className="font-semibold">白方</span> 表现更好，领先 <span className="font-bold">{(analysis.whiteAccuracy - analysis.blackAccuracy).toFixed(1)}%</span>
              </div>
            ) : analysis.blackAccuracy > analysis.whiteAccuracy ? (
              <div className="text-sm bg-green-100 text-green-800 px-4 py-2 rounded-full inline-block">
                <span className="font-semibold">黑方</span> 表现更好，领先 <span className="font-bold">{(analysis.blackAccuracy - analysis.whiteAccuracy).toFixed(1)}%</span>
              </div>
            ) : (
              <div className="text-sm bg-gray-100 text-gray-800 px-4 py-2 rounded-full inline-block">
                双方表现相当，准确度相同
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccuracyDisplay