import React, { useState, useEffect } from 'react'
import { Chessboard } from 'react-chessboard'
import { Chess, Square } from 'chess.js'
import { useGameStore } from '../store/gameStore'
import EvaluationBar from './EvaluationBar'

const ChessBoard: React.FC = () => {
  const { game, analysis, currentMoveIndex, settings } = useGameStore()
  const [boardPosition, setBoardPosition] = useState('start')
  const [moveSquares, setMoveSquares] = useState<Record<string, any>>({})
  const [rightClickedSquares, setRightClickedSquares] = useState<Record<string, any>>({})
  const [moveArrows, setMoveArrows] = useState<Array<[Square, Square]>>([])

  useEffect(() => {
    if (!game || !analysis) return

    // 重建到当前步数的局面
    const tempGame = new Chess()
    const moves = analysis.moves.slice(0, currentMoveIndex)
    
    moves.forEach(analyzedMove => {
      try {
        tempGame.move(analyzedMove.move)
      } catch (error) {
        console.error('Invalid move:', analyzedMove.move)
      }
    })

    setBoardPosition(tempGame.fen())

    // 高亮当前走法
    if (currentMoveIndex > 0 && currentMoveIndex <= analysis.moves.length) {
      const currentMove = analysis.moves[currentMoveIndex - 1]
      const move = tempGame.history({ verbose: true })[currentMoveIndex - 1]
      
      if (move) {
        const squares: Record<string, any> = {}
        
        // Chess.com 风格的走法高亮 - 更鲜明的颜色
        squares[move.from] = { 
          backgroundColor: 'rgba(255, 255, 0, 0.6)',
          border: '3px solid #f59e0b',
          borderRadius: '3px'
        }
        
        squares[move.to] = { 
          backgroundColor: 'rgba(255, 255, 0, 0.8)',
          border: '3px solid #f59e0b',
          borderRadius: '3px'
        }
        
        // 显示走法分类颜色环
        if (settings.showMoveClassification) {
          const classification = currentMove.classification.type
          const color = getClassificationColor(classification)
          squares[move.to] = { 
            ...squares[move.to],
            boxShadow: `inset 0 0 0 6px ${color}`,
            borderRadius: '50%'
          }
        }
        
        setMoveSquares(squares)

        // 显示最佳走法箭头
        if (settings.showBestMove && currentMove.classification.bestMove && 
            currentMove.classification.type !== 'best') {
          // 这里可以添加最佳走法的箭头
          setMoveArrows([])
        }
      }
    } else {
      setMoveSquares({})
      setMoveArrows([])
    }
  }, [game, analysis, currentMoveIndex, settings.showMoveClassification, settings.showBestMove])

  const getClassificationColor = (type: string): string => {
    const colors: Record<string, string> = {
      brilliant: '#1e40af',
      great: '#059669',
      best: '#10b981',
      excellent: '#34d399',
      good: '#6ee7b7',
      book: '#9ca3af',
      inaccuracy: '#fbbf24',
      mistake: '#f59e0b',
      miss: '#ef4444',
      blunder: '#dc2626'
    }
    return colors[type] || '#6b7280'
  }

  const onSquareRightClick = (square: Square) => {
    const colour = 'rgba(0, 0, 255, 0.4)'
    setRightClickedSquares({
      ...rightClickedSquares,
      [square]: rightClickedSquares[square] && rightClickedSquares[square].backgroundColor === colour
        ? undefined
        : { backgroundColor: colour }
    })
  }

  const onSquareClick = (square: Square) => {
    // 清除右键点击的高亮
    setRightClickedSquares({})
  }

  if (!game) {
    return (
      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <div className="w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="w-16 h-16 mx-auto mb-4 text-gray-400">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-lg font-medium">请先导入对局</p>
              <p className="text-sm">支持 PGN 和 FEN 格式</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const currentEvaluation = analysis && currentMoveIndex > 0 
    ? analysis.moves[currentMoveIndex - 1]?.evaluation 
    : 0

  const currentMove = analysis && currentMoveIndex > 0 
    ? analysis.moves[currentMoveIndex - 1]
    : null

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Chess.com 风格的棋盘顶部信息栏 */}
      <div className="px-4 py-3 bg-gradient-to-r from-green-50 to-blue-50 border-b">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            {currentMove && (
              <>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-700">第 {currentMoveIndex} 步:</span>
                  <span className="font-mono font-bold text-lg text-gray-900">{currentMove.move}</span>
                </div>
                
                {/* 走法分类标记 */}
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: getClassificationColor(currentMove.classification.type) }}
                    title={currentMove.classification.type}
                  />
                  <span className="text-xs font-medium text-gray-600 capitalize">
                    {getClassificationText(currentMove.classification.type)}
                  </span>
                </div>
              </>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            {currentMove && (
              <div className="text-right">
                <div className={`font-mono font-bold text-lg ${
                  currentMove.evaluation > 0.5 ? 'text-green-600' : 
                  currentMove.evaluation < -0.5 ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {currentMove.evaluation > 0 ? '+' : ''}{currentMove.evaluation.toFixed(2)}
                </div>
                <div className="text-xs text-gray-500">局面评估</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 棋盘和评估条 */}
      <div className="p-4">
        <div className="flex items-start space-x-4">
          {/* 评估条 */}
          <div className="flex-shrink-0">
            <EvaluationBar evaluation={currentEvaluation} />
          </div>
          
          {/* 棋盘 */}
          <div className="flex-1">
            <div className="relative">
              <Chessboard
                position={boardPosition}
                customSquareStyles={{
                  ...moveSquares,
                  ...rightClickedSquares
                }}
                customArrows={moveArrows}
                boardOrientation={settings.reviewAs === 'black' ? 'black' : 'white'}
                arePiecesDraggable={false}
                onSquareClick={onSquareClick}
                onSquareRightClick={onSquareRightClick}
                customBoardStyle={{
                  borderRadius: '8px',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
                }}
                customDarkSquareStyle={{ backgroundColor: '#b58863' }}
                customLightSquareStyle={{ backgroundColor: '#f0d9b5' }}
                customPremoveDarkSquareStyle={{ backgroundColor: '#b58863' }}
                customPremoveLightSquareStyle={{ backgroundColor: '#f0d9b5' }}
              />
              
              {/* 关键步标记 */}
              {currentMove?.isKeyMove && (
                <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold shadow-lg">
                  ⭐ 关键步
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Chess.com 风格的棋盘底部信息栏 */}
      <div className="px-4 py-3 bg-gray-50 border-t">
        <div className="flex justify-between items-center text-xs text-gray-600">
          <div className="flex items-center space-x-4">
            <span>右键点击格子进行标记</span>
            {currentMove?.threats && currentMove.threats.length > 0 && (
              <span className="flex items-center text-red-600">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                检测到威胁
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <span>
              {settings.reviewAs === 'white' ? '白方视角' : 
               settings.reviewAs === 'black' ? '黑方视角' : '自动翻转'}
            </span>
            {analysis && (
              <span className="font-medium">
                {currentMoveIndex} / {analysis.moves.length}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  function getClassificationText(type: string): string {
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
}

export default ChessBoard