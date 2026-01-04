import { Chess } from 'chess.js'
import clsx from 'clsx'

// 类名合并工具
export const cn = clsx

// 格式化时间
export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

// 格式化数字
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

// 获取走法的代数记号
export const getMoveNotation = (game: Chess, from: string, to: string): string => {
  try {
    const move = game.move({ from, to })
    game.undo()
    return move.san
  } catch {
    return ''
  }
}

// 判断是否为将杀
export const isCheckmate = (game: Chess): boolean => {
  return game.isCheckmate()
}

// 判断是否为将军
export const isCheck = (game: Chess): boolean => {
  return game.inCheck()
}

// 获取局面评估的文字描述
export const getEvaluationText = (evaluation: number): string => {
  if (evaluation > 3) return '白方大优'
  if (evaluation > 1.5) return '白方优势'
  if (evaluation > 0.5) return '白方略优'
  if (evaluation > -0.5) return '均势'
  if (evaluation > -1.5) return '黑方略优'
  if (evaluation > -3) return '黑方优势'
  return '黑方大优'
}

// 获取准确度等级
export const getAccuracyGrade = (accuracy: number): string => {
  if (accuracy >= 95) return 'A+'
  if (accuracy >= 90) return 'A'
  if (accuracy >= 85) return 'B+'
  if (accuracy >= 80) return 'B'
  if (accuracy >= 75) return 'C+'
  if (accuracy >= 70) return 'C'
  if (accuracy >= 65) return 'D+'
  if (accuracy >= 60) return 'D'
  return 'F'
}

// 获取等级颜色
export const getGradeColor = (grade: string): string => {
  if (grade.startsWith('A')) return 'text-green-600'
  if (grade.startsWith('B')) return 'text-blue-600'
  if (grade.startsWith('C')) return 'text-yellow-600'
  if (grade.startsWith('D')) return 'text-orange-600'
  return 'text-red-600'
}

// 获取走法分类的颜色
export const getClassificationColor = (type: string): string => {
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

// 获取走法分类的文字
export const getClassificationText = (type: string): string => {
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

// 解析 PGN 元数据
export const parsePgnMetadata = (pgn: string): Record<string, string> => {
  const metadata: Record<string, string> = {}
  const lines = pgn.split('\n')
  
  for (const line of lines) {
    const match = line.match(/^\[(\w+)\s+"([^"]+)"\]/)
    if (match) {
      metadata[match[1]] = match[2]
    }
  }
  
  return metadata
}

// 生成 FEN 字符串的简短描述
export const describeFen = (fen: string): string => {
  const parts = fen.split(' ')
  const turn = parts[1] === 'w' ? '白方' : '黑方'
  const castling = parts[2]
  const enPassant = parts[3]
  
  let description = `${turn}走棋`
  
  if (castling !== '-') {
    const castlingRights = []
    if (castling.includes('K')) castlingRights.push('白方短易位')
    if (castling.includes('Q')) castlingRights.push('白方长易位')
    if (castling.includes('k')) castlingRights.push('黑方短易位')
    if (castling.includes('q')) castlingRights.push('黑方长易位')
    
    if (castlingRights.length > 0) {
      description += `，可${castlingRights.join('、')}`
    }
  }
  
  if (enPassant !== '-') {
    description += `，可吃过路兵于${enPassant}`
  }
  
  return description
}

// 验证 FEN 字符串
export const isValidFen = (fen: string): boolean => {
  try {
    new Chess(fen)
    return true
  } catch {
    return false
  }
}

// 验证 PGN 字符串
export const isValidPgn = (pgn: string): boolean => {
  try {
    const chess = new Chess()
    chess.loadPgn(pgn)
    return true
  } catch {
    return false
  }
}

// 获取开局 ECO 代码（简化版）
export const getEcoCode = (moves: string[]): string => {
  const moveString = moves.slice(0, 10).join(' ')
  
  // 简化的 ECO 代码映射
  if (moveString.includes('e4 e5 Nf3 Nc6 Bc4')) return 'C50' // 意大利开局
  if (moveString.includes('e4 e5 Nf3 Nc6 Bb5')) return 'C60' // 西班牙开局
  if (moveString.includes('d4 d5 c4')) return 'D06' // 后翼弃兵
  if (moveString.includes('Nf3 d5 g3')) return 'A07' // 国王印度攻击
  if (moveString.includes('e4 c5')) return 'B20' // 西西里防御
  
  return 'A00' // 默认
}

// 计算材料平衡
export const getMaterialBalance = (game: Chess): number => {
  const board = game.board()
  let balance = 0
  
  const pieceValues: Record<string, number> = {
    'p': 1, 'n': 3, 'b': 3, 'r': 5, 'q': 9, 'k': 0,
    'P': -1, 'N': -3, 'B': -3, 'R': -5, 'Q': -9, 'K': 0
  }
  
  for (const row of board) {
    for (const square of row) {
      if (square) {
        balance += pieceValues[square.type] * (square.color === 'w' ? 1 : -1)
      }
    }
  }
  
  return balance
}