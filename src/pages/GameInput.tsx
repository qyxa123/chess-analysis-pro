import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Chess } from 'chess.js'
import { useGameStore } from '../store/gameStore'

const GameInput: React.FC = () => {
  const [input, setInput] = useState('')
  const [inputType, setInputType] = useState<'fen' | 'pgn'>('pgn')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setGame } = useGameStore()

  const handleLoad = () => {
    try {
      const chess = new Chess()
      
      if (inputType === 'fen') {
        chess.load(input.trim())
      } else {
        chess.loadPgn(input.trim())
      }
      
      setGame(chess)
      setError('')
      navigate('/review')
    } catch (err) {
      setError(`无效的 ${inputType.toUpperCase()} 格式`)
    }
  }

  const loadSampleGame = () => {
    const samplePgn = `[Event "Sample Game"]
[Site "Chess.com"]
[Date "2024.01.01"]
[White "Player1"]
[Black "Player2"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. c4 c6 12. cxb5 axb5 13. Nc3 Bb7 14. Bg5 b4 15. Nb1 h6 16. Bh4 c5 17. dxe5 Nxe5 18. Nxe5 dxe5 19. Bxf6 Bxf6 20. Nd2 Re8 21. Qf3 Be7 22. Rad1 Qc7 23. Ne4 Red8 24. Ng3 Rxd1 25. Rxd1 c4 26. Bc2 Qc5 27. b3 cxb3 28. axb3 Bc6 29. Qf5 Bd6 30. h4 Be7 31. h5 Bd6 32. Qf3 Be7 33. Qf5 Bd6 34. Qf3 1/2-1/2`
    
    setInput(samplePgn)
    setInputType('pgn')
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">导入对局</h2>
        
        <div className="mb-4">
          <div className="flex space-x-4 mb-4">
            <button
              onClick={() => setInputType('pgn')}
              className={`px-4 py-2 rounded-md ${
                inputType === 'pgn'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              PGN 格式
            </button>
            <button
              onClick={() => setInputType('fen')}
              className={`px-4 py-2 rounded-md ${
                inputType === 'fen'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              FEN 格式
            </button>
          </div>
          
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              inputType === 'pgn'
                ? '粘贴 PGN 格式的对局记录...'
                : '粘贴 FEN 格式的局面...'
            }
            className="w-full h-64 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <div className="flex space-x-4">
          <button
            onClick={handleLoad}
            disabled={!input.trim()}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            载入对局
          </button>
          
          <button
            onClick={loadSampleGame}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            载入示例对局
          </button>
        </div>

        <div className="mt-8 p-4 bg-gray-50 rounded-md">
          <h3 className="text-lg font-semibold mb-2">使用说明</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• PGN 格式：完整的对局记录，包含走法和元信息</li>
            <li>• FEN 格式：特定局面的棋子位置描述</li>
            <li>• 载入后将进入对局回顾模式，提供详细的分析和教学</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default GameInput