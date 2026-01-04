import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { GameAnalysis } from '../store/gameStore'
import AccuracyDisplay from './AccuracyDisplay'
import MoveClassificationChart from './MoveClassificationChart'

interface GameOverviewProps {
  analysis: GameAnalysis
}

const GameOverview: React.FC<GameOverviewProps> = ({ analysis }) => {
  return (
    <div className="space-y-6">
      {/* 准确度显示 */}
      <AccuracyDisplay analysis={analysis} />

      {/* 局势图 */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">局势曲线</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analysis.gameGraph}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="move" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#666' }}
              />
              <YAxis 
                domain={[-5, 5]}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#666' }}
                tickFormatter={(value) => value > 0 ? `+${value}` : value.toString()}
              />
              <Tooltip 
                formatter={(value: number) => [
                  value > 0 ? `+${value.toFixed(2)}` : value.toFixed(2),
                  '评估值'
                ]}
                labelFormatter={(move) => `第 ${move} 步`}
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="evaluation" 
                stroke="#2563eb" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#2563eb' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 flex justify-center space-x-8 text-sm text-gray-600">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-white border-2 border-gray-400 rounded-full mr-2"></div>
            <span>白方优势</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gray-800 rounded-full mr-2"></div>
            <span>黑方优势</span>
          </div>
        </div>
      </div>

      {/* 走法分类统计 */}
      <MoveClassificationChart analysis={analysis} />

      {/* 开局信息 */}
      {analysis.openingName && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">开局信息</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">开局名称:</span>
              <span className="font-semibold">{analysis.openingName}</span>
            </div>
            {analysis.lastBookMove && (
              <div className="flex justify-between">
                <span className="text-gray-600">理论走法:</span>
                <span className="font-semibold">至第 {analysis.lastBookMove} 步</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">关键步数:</span>
              <span className="font-semibold">{analysis.keyMoves.length} 个</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GameOverview