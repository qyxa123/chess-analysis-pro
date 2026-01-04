import React from 'react'
import { useGameStore } from '../store/gameStore'

interface SettingsPanelProps {
  isOpen: boolean
  onClose: () => void
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
  const { settings, updateSettings } = useGameStore()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">分析设置</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          {/* 显示选项 */}
          <div>
            <h3 className="text-lg font-semibold mb-3">显示选项</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span>显示最佳走法</span>
                <input
                  type="checkbox"
                  checked={settings.showBestMove}
                  onChange={(e) => updateSettings({ showBestMove: e.target.checked })}
                  className="rounded"
                />
              </label>
              
              <label className="flex items-center justify-between">
                <span>显示走法分类</span>
                <input
                  type="checkbox"
                  checked={settings.showMoveClassification}
                  onChange={(e) => updateSettings({ showMoveClassification: e.target.checked })}
                  className="rounded"
                />
              </label>
              
              <label className="flex items-center justify-between">
                <span>显示教练头像</span>
                <input
                  type="checkbox"
                  checked={settings.showCoachAvatar}
                  onChange={(e) => updateSettings({ showCoachAvatar: e.target.checked })}
                  className="rounded"
                />
              </label>
              
              <label className="flex items-center justify-between">
                <span>自动播放后续</span>
                <input
                  type="checkbox"
                  checked={settings.autoplayShowMoves}
                  onChange={(e) => updateSettings({ autoplayShowMoves: e.target.checked })}
                  className="rounded"
                />
              </label>
            </div>
          </div>

          {/* 视角设置 */}
          <div>
            <h3 className="text-lg font-semibold mb-3">复盘视角</h3>
            <div className="space-y-2">
              {[
                { value: 'white', label: '白方视角' },
                { value: 'black', label: '黑方视角' },
                { value: 'both', label: '双方视角' }
              ].map(option => (
                <label key={option.value} className="flex items-center">
                  <input
                    type="radio"
                    name="reviewAs"
                    value={option.value}
                    checked={settings.reviewAs === option.value}
                    onChange={(e) => updateSettings({ reviewAs: e.target.value as any })}
                    className="mr-2"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 引擎设置 */}
          <div>
            <h3 className="text-lg font-semibold mb-3">引擎设置</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  分析深度: {settings.engineStrength}
                </label>
                <input
                  type="range"
                  min="10"
                  max="25"
                  value={settings.engineStrength}
                  onChange={(e) => updateSettings({ engineStrength: parseInt(e.target.value) })}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>快速</span>
                  <span>平衡</span>
                  <span>深度</span>
                </div>
              </div>
              
              <div className="text-sm text-gray-600">
                <p>• 深度 10-15: 快速分析，适合初学者</p>
                <p>• 深度 16-20: 平衡分析，推荐设置</p>
                <p>• 深度 21-25: 深度分析，需要更多时间</p>
              </div>
            </div>
          </div>

          {/* 音频设置 */}
          <div>
            <h3 className="text-lg font-semibold mb-3">音频设置</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span>启用语音朗读</span>
                <input
                  type="checkbox"
                  checked={settings.enableAudio || false}
                  onChange={(e) => updateSettings({ enableAudio: e.target.checked })}
                  className="rounded"
                />
              </label>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  语音速度
                </label>
                <select
                  value={settings.speechRate || 1}
                  onChange={(e) => updateSettings({ speechRate: parseFloat(e.target.value) })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value={0.5}>慢速</option>
                  <option value={1}>正常</option>
                  <option value={1.5}>快速</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
          <button
            onClick={() => {
              // 重置为默认设置
              updateSettings({
                showBestMove: true,
                reviewAs: 'both',
                showMoveClassification: true,
                autoplayShowMoves: true,
                showCoachAvatar: true,
                engineStrength: 15,
                enableAudio: false,
                speechRate: 1
              })
            }}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            重置默认
          </button>
          
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  )
}

export default SettingsPanel