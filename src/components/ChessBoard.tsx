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
        
        // Chess.com 风格的走法高亮
        squares[move.from] = { 
          backgroundColor: 'rgba(255, 255, 0, 0.4)',
          border: '2px solid #f59e0b'
        }
        
        squares[move.to] = { 
          backgroundColor: 'rgba(255, 255, 0, 0.6)',
          border: '2px solid #f59e0b'
        }
        
        // 显示走法分类颜色
        if (settings.showMoveClassification) {
          const classification = currentMove.classification.type
          const color = getClassificationColor(classification)
          squares[move.to] = { 
            ...squares[move.to],
            boxShadow: `inset 0 0 0 4px ${color}`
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
      <div className="bg-white rounded-lg shadow p-6">
        <div className="w-full aspect-square bg-gray-100 rounded flex items-center justify-center">
          <p className="text-gray-500">请先导入对局</p>
        </div>
      </div>
    )
  }

  const currentEvaluation = analysis && currentMoveIndex > 0 
    ? analysis.moves[currentMoveIndex - 1]?.evaluation 
    : 0

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* 棋盘顶部信息 */}
      <div className="px-4 py-2 bg-gray-50 border-b flex justify-between items-center">
        <div className="text-sm text-gray-600">
          {analysis && currentMoveIndex > 0 && (
            <>
              第 {currentMoveIndex} 步: <span className="font-mono font-semibold">{analysis.moves[currentMoveIndex - 1]?.move}</span>
            </>
          )}
        </div>
        <div className="text-sm text-gray-600">
          {analysis && currentMoveIndex > 0 && (
            <>
              评估: <span className={`font-mono font-semibold ${
                analysis.moves[currentMoveIndex - 1]?.evaluation > 0 ? 'text-green-600' : 
                analysis.moves[currentMoveIndex - 1]?.evaluation < 0 ? 'text-red-600' : 'text-gray-600'
              }`}>
                {analysis.moves[currentMoveIndex - 1]?.evaluation > 0 ? '+' : ''}
                {analysis.moves[currentMoveIndex - 1]?.evaluation.toFixed(2)}
              </span>
            </>
          )}
        </div>
      </div>

      {/* 棋盘和评估条 */}
      <div className="p-4">
        <div className="flex items-center space-x-4">
          {/* 评估条 */}
          <div className="flex-shrink-0">
            <EvaluationBar evaluation={currentEvaluation} />
          </div>
          
          {/* 棋盘 */}
          <div className="flex-1 max-w-lg">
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
                borderRadius: '4px',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
              }}
              customDarkSquareStyle={{ backgroundColor: '#b58863' }}
              customLightSquareStyle={{ backgroundColor: '#f0d9b5' }}
            />
          </div>
        </div>
      </div>

      {/* 棋盘底部信息 */}
      <div className="px-4 py-2 bg-gray-50 border-t">
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>右键点击格子进行标记</span>
          <span>
            {settings.reviewAs === 'white' ? '白方视角' : 
             settings.reviewAs === 'black' ? '黑方视角' : '双方视角'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ChessBoard