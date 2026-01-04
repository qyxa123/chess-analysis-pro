import { create } from 'zustand'
import { Chess } from 'chess.js'

export interface MoveClassification {
  type: 'brilliant' | 'great' | 'best' | 'excellent' | 'good' | 'book' | 'inaccuracy' | 'mistake' | 'miss' | 'blunder'
  evaluation: number
  bestMove?: string
  explanation?: string
}

export interface AnalyzedMove {
  move: string
  fen: string
  evaluation: number
  classification: MoveClassification
  isKeyMove: boolean
  threats?: string[]
  followUp?: string[]
}

export interface GameAnalysis {
  moves: AnalyzedMove[]
  whiteAccuracy: number
  blackAccuracy: number
  openingName?: string
  lastBookMove?: number
  keyMoves: number[]
  gameGraph: { move: number; evaluation: number }[]
}

interface GameState {
  game: Chess | null
  analysis: GameAnalysis | null
  currentMoveIndex: number
  isAnalyzing: boolean
  settings: {
    showBestMove: boolean
    reviewAs: 'white' | 'black' | 'both'
    showMoveClassification: boolean
    autoplayShowMoves: boolean
    showCoachAvatar: boolean
    engineStrength: number
    enableAudio: boolean
    speechRate: number
    showRetryOption: boolean
  }
}

interface GameActions {
  setGame: (game: Chess) => void
  setAnalysis: (analysis: GameAnalysis) => void
  setCurrentMoveIndex: (index: number) => void
  setIsAnalyzing: (analyzing: boolean) => void
  updateSettings: (settings: Partial<GameState['settings']>) => void
  nextKeyMove: () => void
  previousKeyMove: () => void
  goToMove: (index: number) => void
}

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  game: null,
  analysis: null,
  currentMoveIndex: 0,
  isAnalyzing: false,
  settings: {
    showBestMove: true,
    reviewAs: 'both',
    showMoveClassification: true,
    autoplayShowMoves: true,
    showCoachAvatar: true,
    engineStrength: 15,
    enableAudio: false,
    speechRate: 1,
    showRetryOption: true
  },

  setGame: (game) => set({ game, currentMoveIndex: 0 }),
  
  setAnalysis: (analysis) => set({ analysis }),
  
  setCurrentMoveIndex: (index) => set({ currentMoveIndex: index }),
  
  setIsAnalyzing: (analyzing) => set({ isAnalyzing: analyzing }),
  
  updateSettings: (newSettings) => 
    set((state) => ({ 
      settings: { ...state.settings, ...newSettings } 
    })),

  nextKeyMove: () => {
    const { analysis, currentMoveIndex } = get()
    if (!analysis) return
    
    const nextKeyMove = analysis.keyMoves.find(move => move > currentMoveIndex)
    if (nextKeyMove !== undefined) {
      set({ currentMoveIndex: nextKeyMove })
    }
  },

  previousKeyMove: () => {
    const { analysis, currentMoveIndex } = get()
    if (!analysis) return
    
    const prevKeyMove = analysis.keyMoves
      .slice()
      .reverse()
      .find(move => move < currentMoveIndex)
    if (prevKeyMove !== undefined) {
      set({ currentMoveIndex: prevKeyMove })
    }
  },

  goToMove: (index) => set({ currentMoveIndex: index })
}))