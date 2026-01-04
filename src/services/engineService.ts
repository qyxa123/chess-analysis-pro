import { Chess } from 'chess.js'
import { GameAnalysis, AnalyzedMove, MoveClassification } from '../store/gameStore'

// 模拟 Stockfish 引擎分析
// 在实际项目中，这里应该集成真正的 Stockfish.js
export const analyzeGame = async (game: Chess): Promise<GameAnalysis> => {
  // 模拟分析延迟
  await new Promise(resolve => setTimeout(resolve, 2000))

  const moves = game.history({ verbose: true })
  const analyzedMoves: AnalyzedMove[] = []
  const gameGraph: { move: number; evaluation: number }[] = []
  const keyMoves: number[] = []

  // 重建游戏以分析每一步
  const tempGame = new Chess()
  let currentEvaluation = 0

  for (let i = 0; i < moves.length; i++) {
    const move = moves[i]
    tempGame.move(move)
    
    // 模拟评估值变化
    const randomChange = (Math.random() - 0.5) * 0.8
    currentEvaluation += randomChange
    
    // 偶尔产生大的评估变化（失误）
    if (Math.random() < 0.1) {
      currentEvaluation += (Math.random() - 0.5) * 3
    }
    
    // 限制评估值范围
    currentEvaluation = Math.max(-5, Math.min(5, currentEvaluation))
    
    const classification = classifyMove(currentEvaluation, randomChange, i)
    const isKeyMove = Math.abs(randomChange) > 0.5 || classification.type === 'blunder' || classification.type === 'brilliant'
    
    if (isKeyMove) {
      keyMoves.push(i + 1)
    }

    const analyzedMove: AnalyzedMove = {
      move: move.san,
      fen: tempGame.fen(),
      evaluation: currentEvaluation,
      classification,
      isKeyMove,
      threats: generateThreats(tempGame, classification.type),
      followUp: generateFollowUp(tempGame, classification.type)
    }

    analyzedMoves.push(analyzedMove)
    gameGraph.push({ move: i + 1, evaluation: currentEvaluation })
  }

  // 计算准确度
  const whiteAccuracy = calculateAccuracy(analyzedMoves, true)
  const blackAccuracy = calculateAccuracy(analyzedMoves, false)

  return {
    moves: analyzedMoves,
    whiteAccuracy,
    blackAccuracy,
    openingName: "意大利开局",
    lastBookMove: Math.min(8, moves.length),
    keyMoves,
    gameGraph: [{ move: 0, evaluation: 0 }, ...gameGraph]
  }
}

const classifyMove = (evaluation: number, change: number, moveIndex: number): MoveClassification => {
  const absChange = Math.abs(change)
  
  // 开局阶段更多理论走法
  if (moveIndex < 10 && Math.random() < 0.3) {
    return {
      type: 'book',
      evaluation,
      explanation: '这是开局理论中的标准走法，有助于快速发展和控制中心。'
    }
  }

  // 根据评估变化分类
  if (change < -1.5) {
    return {
      type: 'blunder',
      evaluation,
      bestMove: generateBestMove(),
      explanation: '这是一个严重的失误，大幅恶化了局面。对手现在获得了决定性的优势。'
    }
  } else if (change < -0.8) {
    return {
      type: 'mistake',
      evaluation,
      bestMove: generateBestMove(),
      explanation: '这个走法不够准确，让对手获得了明显优势。需要更仔细地计算后果。'
    }
  } else if (change < -0.3) {
    return {
      type: 'inaccuracy',
      evaluation,
      bestMove: generateBestMove(),
      explanation: '这个走法略有不足，虽然不是致命错误，但有更好的选择。'
    }
  } else if (change > 1.0 && Math.random() < 0.1) {
    return {
      type: 'brilliant',
      evaluation,
      explanation: '精彩的走法！这个深度计算或牺牲展现了出色的战术眼光。'
    }
  } else if (change > 0.5) {
    return {
      type: 'great',
      evaluation,
      explanation: '很棒的走法！显著改善了局面，抓住了重要的机会。'
    }
  } else if (absChange < 0.1) {
    return {
      type: 'best',
      evaluation,
      explanation: '这是引擎的首选走法，在当前局面下最为准确。'
    }
  } else if (absChange < 0.2) {
    return {
      type: 'excellent',
      evaluation,
      explanation: '优秀的走法，几乎和最佳选择一样好，展现了良好的判断力。'
    }
  } else {
    return {
      type: 'good',
      evaluation,
      explanation: '不错的走法，虽然不是最优但仍然合理，保持了局面的平衡。'
    }
  }
}

const generateBestMove = (): string => {
  const moves = ['Nf3', 'Bc4', 'O-O', 'Re1', 'Bg5', 'Nd5', 'Qh5', 'Rxe4']
  return moves[Math.floor(Math.random() * moves.length)]
}

const generateThreats = (game: Chess, classificationType: string): string[] => {
  // 根据走法类型和随机性决定是否生成威胁
  const shouldGenerateThreats = () => {
    switch (classificationType) {
      case 'brilliant':
      case 'great':
        return Math.random() < 0.4 // 40% 概率
      case 'best':
      case 'excellent':
        return Math.random() < 0.25 // 25% 概率
      case 'good':
        return Math.random() < 0.15 // 15% 概率
      case 'mistake':
      case 'blunder':
        return Math.random() < 0.35 // 35% 概率（暴露威胁）
      case 'inaccuracy':
        return Math.random() < 0.20 // 20% 概率
      default:
        return Math.random() < 0.10 // 10% 概率
    }
  }

  if (!shouldGenerateThreats()) return []

  // 根据走法类型选择合适的威胁
  const threatsByType: Record<string, string[]> = {
    brilliant: [
      '创造复杂的战术组合',
      '牺牲子力换取攻击优势',
      '发现隐藏的战术机会',
      '建立决定性的攻击阵型'
    ],
    great: [
      '获得重要的位置优势',
      '控制关键的战略要点',
      '建立强大的攻击压力',
      '改善棋子协调性'
    ],
    best: [
      '保持最佳的局面平衡',
      '维持子力和位置优势',
      '防止对手的反击机会'
    ],
    excellent: [
      '巩固位置优势',
      '改善棋子活动性',
      '控制重要格子'
    ],
    good: [
      '保持合理的局面',
      '维持棋子协调',
      '防守关键位置'
    ],
    mistake: [
      '给对手战术机会',
      '削弱己方防御',
      '失去重要控制权',
      '暴露棋子弱点'
    ],
    blunder: [
      '严重暴露国王安全',
      '直接丢失重要子力',
      '给对手决定性优势',
      '破坏己方局面结构'
    ],
    inaccuracy: [
      '略微削弱局面',
      '给对手小的机会',
      '偏离最佳路线'
    ],
    book: [
      '遵循开局理论',
      '发展棋子到理想位置',
      '控制中心区域'
    ]
  }

  const availableThreats = threatsByType[classificationType] || threatsByType.good
  const selectedThreat = availableThreats[Math.floor(Math.random() * availableThreats.length)]
  
  return [selectedThreat]
}

const generateFollowUp = (game: Chess, classificationType: string): string[] => {
  if (Math.random() < 0.6) return [] // 不是所有走法都有后续

  const followUps = [
    '1...Nxe4 2.Qh5+ g6 3.Qxe4',
    '1...Bxf7+ Kxf7 2.Qh5+ Kg8 3.Qh7#',
    '1...Rxd4 2.cxd4 Qxd4+ 3.Kh1',
    '1...f5 2.exf6 Nxf6 3.Bg5'
  ]

  const numLines = Math.random() < 0.7 ? 1 : Math.random() < 0.9 ? 2 : 3
  return followUps.slice(0, numLines)
}

const calculateAccuracy = (moves: AnalyzedMove[], isWhite: boolean): number => {
  const playerMoves = moves.filter((_, index) => 
    isWhite ? index % 2 === 0 : index % 2 === 1
  )

  if (playerMoves.length === 0) return 100

  let totalScore = 0
  playerMoves.forEach(move => {
    switch (move.classification.type) {
      case 'brilliant':
      case 'great':
      case 'best':
        totalScore += 100
        break
      case 'excellent':
        totalScore += 95
        break
      case 'good':
        totalScore += 85
        break
      case 'book':
        totalScore += 90
        break
      case 'inaccuracy':
        totalScore += 75
        break
      case 'mistake':
        totalScore += 60
        break
      case 'miss':
        totalScore += 70
        break
      case 'blunder':
        totalScore += 30
        break
      default:
        totalScore += 80
    }
  })

  return Math.round(totalScore / playerMoves.length)
}