import React, { useState } from 'react'
import { useGameStore } from '../store/gameStore'

interface EngineVariation {
  moves: string[]
  evaluation: number
  depth: number
  nodes: number
  time: number
  pv: string
}

const EnginePanel: React.FC = () => {
  const { analysis, currentMoveIndex, settings } = useGameStore()
  const [selectedVariation, setSelectedVariation] = useState(0)

  if (!analysis || currentMoveIndex === 0) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b bg-gray-50">
          <h3 className="font-semibold text-gray-900 flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            引擎分析
          </h3>
        </div>
        <div className="p-4 text-center text-gray-500">
          <div className="mb-2">
            <svg className="w-8 h-8 mx-auto text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-sm">选择一个走法查看引擎分析</p>
        </div>
      </div>
    )
  }

  const currentMove = analysis.moves[currentMoveIndex - 1]
  if (!currentMove) return null

  // 模拟多个引擎变例
  const variations: EngineVariation[] = [
    {
      moves: ['Nf3', 'Bc4', 'O-O', 'Re1'],
      evaluation: currentMove.evaluation,
      depth: 22,
      nodes: 1250000,
      time: 1.2,
      pv: 'Nf3 Nc6 Bc4 Be7 O-O Nf6 Re1 O-O'
    },
    {
      moves: ['Bc4', 'Nf3', 'O-O', 'd3'],
      evaluation: currentMove.evaluation - 0.15,
      depth: 20,
      nodes: 980000,
      time: 0.9,
      pv: 'Bc4 Nc6 Nf3 Be7 O-O Nf6 d3'
    },
    {
      moves: ['d3', 'Nf3', 'Bg5', 'Nbd2'],
      evaluation: currentMove.evaluation - 0.32,
      depth: 19,
      nodes: 750000,
      time: 0.7,
      pv: 'd3 Nc6 Nf3 Be7 Bg5 Nf6'
    }
  ]

  const formatEvaluation = (evalValue: number): string => {
    if (Math.abs(evalValue) >= 10) {
      return evalValue > 0 ? 'M' : '-M'
    }
    return evalValue > 0 ? `+${evalValue.toFixed(2)}` : evalValue.toFixed(2)
  }

  const formatNodes = (nodes: number): string => {
    if (nodes >= 1000000) {
      return `${(nodes / 1000000).toFixed(1)}M`
    } else if (nodes >= 1000) {
      return `${(nodes / 1000).toFixed(0)}k`
    }
    return nodes.toString()
  }

  const getEvaluationColor = (evalValue: number): string => {
    if (evalValue > 1) return 'text-green-600'
    if (evalValue > 0.3) return 'text-green-500'
    if (evalValue > -0.3) return 'text-gray-600'
    if (evalValue > -1) return 'text-orange-500'
    return 'text-red-600'
  }

  return (
    <div className="bg-white rounded-lg shadow">
      {/* 标题栏 */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-gray-900 flex items-center">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
            引擎分析
          </h3>
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <span>Stockfish 16</span>
            <span>•</span>
            <span>深度 {variations[0].depth}</span>
          </div>
        </div>
      </div>

      {/* 当前走法评估 */}
      <div className="p-4 border-b bg-blue-50">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-sm text-gray-600">当前走法:</span>
            <span className="ml-2 font-mono font-bold text-lg">{currentMove.move}</span>
          </div>
          <div className="text-right">
            <div className={`font-mono font-bold text-lg ${getEvaluationColor(currentMove.evaluation)}`}>
              {formatEvaluation(currentMove.evaluation)}
            </div>
            <div className="text-xs text-gray-500">
              {currentMove.classification.type === 'best' ? '最佳走法' : '引擎评估'}
            </div>
          </div>
        </div>
      </div>

      {/* 引擎变例列表 */}
      <div className="max-h-64 overflow-y-auto">
        {variations.map((variation, index) => (
          <div
            key={index}
            onClick={() => setSelectedVariation(index)}
            className={`p-3 border-b cursor-pointer hover:bg-gray-50 transition-colors ${
              selectedVariation === index ? 'bg-blue-50 border-blue-200' : ''
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded font-mono">
                  #{index + 1}
                </span>
                <span className={`font-mono font-semibold ${getEvaluationColor(variation.evaluation)}`}>
                  {formatEvaluation(variation.evaluation)}
                </span>
              </div>
              <div className="text-xs text-gray-500 text-right">
                <div>深度 {variation.depth}</div>
                <div>{formatNodes(variation.nodes)} 节点</div>
              </div>
            </div>
            
            {/* 主要变例 */}
            <div className="text-sm font-mono text-gray-700 mb-1">
              {variation.moves.slice(0, 4).join(' ')}
              {variation.moves.length > 4 && '...'}
            </div>
            
            {/* 完整变例（选中时显示） */}
            {selectedVariation === index && (
              <div className="mt-2 p-2 bg-gray-50 rounded text-xs font-mono text-gray-600">
                {variation.pv}
              </div>
            )}
            
            {/* 计算信息 */}
            <div className="flex justify-between items-center text-xs text-gray-500 mt-1">
              <span>{variation.time}s</span>
              <span>{formatNodes(variation.nodes)} nps</span>
            </div>
          </div>
        ))}
      </div>

      {/* 引擎设置 */}
      <div className="p-3 border-t bg-gray-50">
        <div className="flex justify-between items-center text-xs">
          <div className="flex items-center space-x-3">
            <label className="flex items-center space-x-1">
              <input
                type="checkbox"
                checked={settings.showBestMove}
                onChange={() => {
                  // 这里可以添加设置更新逻辑
                }}
                className="rounded"
              />
              <span>显示最佳走法</span>
            </label>
          </div>
          
          <div className="flex items-center space-x-2">
            <span>深度:</span>
            <select className="border rounded px-1 py-0.5 text-xs">
              <option value="15">15</option>
              <option value="20">20</option>
              <option value="25">25</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnginePanel