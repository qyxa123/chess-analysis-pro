import React, { useState, useEffect } from 'react'
import { Chess } from 'chess.js'

interface SavedGame {
  id: string
  name: string
  pgn: string
  date: string
  white: string
  black: string
  result: string
  opening: string
  tags: string[]
  notes: string
  analysis?: any
}

interface Collection {
  id: string
  name: string
  description: string
  games: string[] // game IDs
  createdAt: string
}

const GameLibrary: React.FC = () => {
  const [savedGames, setSavedGames] = useState<SavedGame[]>([])
  const [collections, setCollections] = useState<Collection[]>([])
  const [selectedCollection, setSelectedCollection] = useState<string>('all')
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [showNewCollection, setShowNewCollection] = useState(false)

  useEffect(() => {
    loadSavedGames()
    loadCollections()
  }, [])

  const loadSavedGames = () => {
    const saved = localStorage.getItem('chess-saved-games')
    if (saved) {
      setSavedGames(JSON.parse(saved))
    }
  }

  const loadCollections = () => {
    const saved = localStorage.getItem('chess-collections')
    if (saved) {
      setCollections(JSON.parse(saved))
    } else {
      // 创建默认收藏夹
      const defaultCollections: Collection[] = [
        {
          id: 'favorites',
          name: '收藏夹',
          description: '我最喜欢的对局',
          games: [],
          createdAt: new Date().toISOString()
        },
        {
          id: 'study',
          name: '学习对局',
          description: '用于学习的经典对局',
          games: [],
          createdAt: new Date().toISOString()
        }
      ]
      setCollections(defaultCollections)
      localStorage.setItem('chess-collections', JSON.stringify(defaultCollections))
    }
  }

  const saveGame = (gameData: Partial<SavedGame>) => {
    const newGame: SavedGame = {
      id: Date.now().toString(),
      name: gameData.name || '未命名对局',
      pgn: gameData.pgn || '',
      date: new Date().toISOString(),
      white: gameData.white || '白方',
      black: gameData.black || '黑方',
      result: gameData.result || '*',
      opening: gameData.opening || '未知开局',
      tags: gameData.tags || [],
      notes: gameData.notes || '',
      analysis: gameData.analysis
    }

    const updated = [...savedGames, newGame]
    setSavedGames(updated)
    localStorage.setItem('chess-saved-games', JSON.stringify(updated))
  }

  const deleteGame = (gameId: string) => {
    const updated = savedGames.filter(game => game.id !== gameId)
    setSavedGames(updated)
    localStorage.setItem('chess-saved-games', JSON.stringify(updated))

    // 从所有收藏夹中移除
    const updatedCollections = collections.map(collection => ({
      ...collection,
      games: collection.games.filter(id => id !== gameId)
    }))
    setCollections(updatedCollections)
    localStorage.setItem('chess-collections', JSON.stringify(updatedCollections))
  }

  const addToCollection = (gameId: string, collectionId: string) => {
    const updatedCollections = collections.map(collection => {
      if (collection.id === collectionId && !collection.games.includes(gameId)) {
        return {
          ...collection,
          games: [...collection.games, gameId]
        }
      }
      return collection
    })
    setCollections(updatedCollections)
    localStorage.setItem('chess-collections', JSON.stringify(updatedCollections))
  }

  const createCollection = (name: string, description: string) => {
    const newCollection: Collection = {
      id: Date.now().toString(),
      name,
      description,
      games: [],
      createdAt: new Date().toISOString()
    }

    const updated = [...collections, newCollection]
    setCollections(updated)
    localStorage.setItem('chess-collections', JSON.stringify(updated))
  }

  const getFilteredGames = () => {
    if (selectedCollection === 'all') {
      return savedGames
    }
    
    const collection = collections.find(c => c.id === selectedCollection)
    if (!collection) return []
    
    return savedGames.filter(game => collection.games.includes(game.id))
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">对局库</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowNewCollection(true)}
            className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
          >
            新建收藏夹
          </button>
          <button
            onClick={() => setShowSaveDialog(true)}
            className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
          >
            保存对局
          </button>
        </div>
      </div>

      {/* 收藏夹选择 */}
      <div className="mb-4">
        <div className="flex space-x-2 overflow-x-auto">
          <button
            onClick={() => setSelectedCollection('all')}
            className={`px-3 py-1 rounded text-sm whitespace-nowrap ${
              selectedCollection === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            全部对局 ({savedGames.length})
          </button>
          {collections.map(collection => (
            <button
              key={collection.id}
              onClick={() => setSelectedCollection(collection.id)}
              className={`px-3 py-1 rounded text-sm whitespace-nowrap ${
                selectedCollection === collection.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {collection.name} ({collection.games.length})
            </button>
          ))}
        </div>
      </div>

      {/* 对局列表 */}
      <div className="space-y-3">
        {getFilteredGames().map(game => (
          <div key={game.id} className="border rounded-lg p-4 hover:bg-gray-50">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold">{game.name}</h3>
              <div className="flex space-x-2">
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      addToCollection(game.id, e.target.value)
                      e.target.value = ''
                    }
                  }}
                  className="text-xs border rounded px-2 py-1"
                  defaultValue=""
                >
                  <option value="">添加到...</option>
                  {collections.map(collection => (
                    <option key={collection.id} value={collection.id}>
                      {collection.name}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => deleteGame(game.id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  删除
                </button>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 mb-2">
              <span>{game.white} vs {game.black}</span>
              <span className="mx-2">•</span>
              <span>{game.result}</span>
              <span className="mx-2">•</span>
              <span>{new Date(game.date).toLocaleDateString()}</span>
            </div>
            
            <div className="text-sm text-gray-500 mb-2">
              {game.opening}
            </div>
            
            {game.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {game.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            
            {game.notes && (
              <p className="text-sm text-gray-600 italic">{game.notes}</p>
            )}
            
            <div className="flex space-x-2 mt-3">
              <button
                onClick={() => {
                  // 加载对局到分析器
                  try {
                    const chess = new Chess()
                    chess.loadPgn(game.pgn)
                    // 这里应该调用 useGameStore 的 setGame
                    console.log('Loading game:', game.name)
                  } catch (error) {
                    console.error('Failed to load game:', error)
                  }
                }}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                分析
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(game.pgn)
                }}
                className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
              >
                复制PGN
              </button>
            </div>
          </div>
        ))}
        
        {getFilteredGames().length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>暂无保存的对局</p>
          </div>
        )}
      </div>

      {/* 保存对局对话框 */}
      {showSaveDialog && (
        <SaveGameDialog
          onSave={saveGame}
          onClose={() => setShowSaveDialog(false)}
        />
      )}

      {/* 新建收藏夹对话框 */}
      {showNewCollection && (
        <NewCollectionDialog
          onCreate={createCollection}
          onClose={() => setShowNewCollection(false)}
        />
      )}
    </div>
  )
}

// 保存对局对话框组件
const SaveGameDialog: React.FC<{
  onSave: (game: Partial<SavedGame>) => void
  onClose: () => void
}> = ({ onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    white: '',
    black: '',
    result: '*',
    opening: '',
    tags: '',
    notes: '',
    pgn: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold mb-4">保存对局</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="对局名称"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full border rounded px-3 py-2"
            required
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="白方"
              value={formData.white}
              onChange={(e) => setFormData({...formData, white: e.target.value})}
              className="border rounded px-3 py-2"
            />
            <input
              type="text"
              placeholder="黑方"
              value={formData.black}
              onChange={(e) => setFormData({...formData, black: e.target.value})}
              className="border rounded px-3 py-2"
            />
          </div>
          <input
            type="text"
            placeholder="开局名称"
            value={formData.opening}
            onChange={(e) => setFormData({...formData, opening: e.target.value})}
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="标签 (用逗号分隔)"
            value={formData.tags}
            onChange={(e) => setFormData({...formData, tags: e.target.value})}
            className="w-full border rounded px-3 py-2"
          />
          <textarea
            placeholder="PGN 数据"
            value={formData.pgn}
            onChange={(e) => setFormData({...formData, pgn: e.target.value})}
            className="w-full border rounded px-3 py-2 h-24"
            required
          />
          <textarea
            placeholder="备注"
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
            className="w-full border rounded px-3 py-2 h-16"
          />
          <div className="flex space-x-3">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              保存
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// 新建收藏夹对话框组件
const NewCollectionDialog: React.FC<{
  onCreate: (name: string, description: string) => void
  onClose: () => void
}> = ({ onCreate, onClose }) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onCreate(name, description)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold mb-4">新建收藏夹</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="收藏夹名称"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
          <textarea
            placeholder="描述"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded px-3 py-2 h-20"
          />
          <div className="flex space-x-3">
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              创建
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default GameLibrary