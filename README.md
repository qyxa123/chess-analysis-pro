# 🏆 Chess Analysis Pro

> 专业的Chess.com风格国际象棋分析工具，包含AI教练、走法分类和交互式复盘功能

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-4.0-646CFF.svg)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[🎮 在线演示](https://qyxa123.github.io/chess-analysis-pro) | [📖 文档](#使用说明) | [🚀 快速开始](#快速开始)

---

## ✨ 核心特性

### 🎯 专业分析
- **🔍 PGN/FEN导入** - 支持多种格式的对局导入
- **🤖 AI虚拟教练** - 智能走法解释和战术指导
- **📊 10种走法分类** - 从精彩到严重失误的完整评级系统
- **🎯 准确度评分** - 专业的0-100分表现评估

### 🎮 交互体验
- **🎨 Chess.com风格界面** - 专业美观的用户界面
- **📈 实时评估条** - 动态显示局面优势变化
- **⚡ 关键步导航** - 快速跳转到重要位置
- **⌨️ 键盘快捷键** - 完整的快捷键支持
- **🔄 重试系统** - 在失误处练习更好的走法

### 📊 深度分析
- **📋 对局概览** - 全面的统计数据和可视化图表
- **⚠️ 威胁分析** - 智能识别战术威胁和机会
- **📚 开局识别** - ECO代码和理论走法追踪
- **📝 详细记录** - 完整的走法历史和分类标记

## 🚀 快速开始

### 环境要求
- Node.js 16.0+
- npm 或 yarn

### 安装运行

```bash
# 克隆项目
git clone https://github.com/qyxa123/chess-analysis-pro.git
cd chess-analysis-pro

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 🎯 使用说明

### 1️⃣ 导入对局
- 在首页粘贴PGN或FEN格式的对局数据
- 或点击"载入示例对局"体验功能

### 2️⃣ 查看概览
- 📊 查看双方准确度评分和等级
- 📈 浏览走法分类统计
- 📋 了解对局基本信息

### 3️⃣ 开始分析
- 🎮 使用控制按钮或键盘导航
- 🤖 阅读AI教练的详细解释
- ⭐ 跳转到关键步骤重点学习

### 4️⃣ 深度学习
- 🔄 在失误处使用重试功能
- ⚠️ 查看威胁分析和后续变化
- 📚 学习开局理论和定式

## 🛠️ 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.x | 前端框架 |
| TypeScript | 5.x | 类型安全 |
| Vite | 4.x | 构建工具 |
| Tailwind CSS | 3.x | 样式框架 |
| chess.js | 1.x | 象棋逻辑 |
| react-chessboard | 4.x | 棋盘组件 |
| Zustand | 4.x | 状态管理 |

## 🎮 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `←` / `→` | 上一步 / 下一步 |
| `Shift + ←` / `→` | 上一个 / 下一个关键步 |
| `Home` / `End` | 到开始 / 结尾 |
| `Space` | 下一步 |
| `Backspace` | 上一步 |

## 📸 功能截图

### 对局概览
- 专业的准确度显示和等级评定
- 详细的走法分类统计
- 清晰的对局信息展示

### 分析界面
- Chess.com风格的评估条
- 智能的AI教练指导
- 完整的走法列表和导航

### 交互功能
- 重试系统让你练习更好的走法
- 威胁分析帮助理解战术要点
- 键盘快捷键提升使用效率

## 🎯 走法分类系统

| 分类 | 图标 | 说明 |
|------|------|------|
| Brilliant | ⭐ | 精彩的牺牲或深度计算 |
| Great | 🎯 | 改变局面的关键走法 |
| Best | ✅ | 引擎的首选走法 |
| Excellent | 👍 | 接近最佳的优秀走法 |
| Good | 👌 | 合理的走法选择 |
| Book | 📖 | 开局理论走法 |
| Inaccuracy | ⚠️ | 轻微的不精确 |
| Mistake | ❌ | 明显的错误 |
| Miss | 😞 | 错过的机会 |
| Blunder | 💥 | 严重的失误 |

## 🔧 项目结构

```
src/
├── components/          # React组件
│   ├── ChessBoard.tsx  # 棋盘组件
│   ├── CoachPanel.tsx  # 教练面板
│   ├── GameControls.tsx # 游戏控制
│   ├── MoveList.tsx    # 走法列表
│   ├── AccuracyDisplay.tsx # 准确度显示
│   └── EvaluationBar.tsx # 评估条
├── pages/              # 页面组件
│   ├── GameInput.tsx   # 对局导入
│   └── GameReview.tsx  # 对局分析
├── services/           # 服务层
│   └── engineService.ts # 引擎分析
├── store/              # 状态管理
│   └── gameStore.ts    # 全局状态
├── utils/              # 工具函数
│   └── helpers.ts      # 辅助函数
└── hooks/              # 自定义Hook
    └── useKeyboardShortcuts.ts # 快捷键
```

## 🚧 开发计划

### ✅ 已完成
- [x] 基础项目架构
- [x] Chess.com风格界面
- [x] 完整的走法分类系统
- [x] AI虚拟教练功能
- [x] 对局概览和统计
- [x] 关键步导航系统
- [x] 重试功能
- [x] 键盘快捷键支持
- [x] 响应式设计

### 🚧 进行中
- [ ] 集成真实Stockfish.js引擎
- [ ] 完善音频朗读功能
- [ ] 添加更多图表和可视化

### 🔮 未来计划
- [ ] 开局数据库集成
- [ ] 导出分析报告
- [ ] 多语言支持
- [ ] 移动端优化
- [ ] 在线对战功能

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- 灵感来源于 [Chess.com](https://chess.com) 的分析界面
- 使用现代React生态系统构建
- 教育目的的象棋引擎模拟

## 📞 联系方式

- GitHub: [@qyxa123](https://github.com/qyxa123)
- 项目链接: [https://github.com/qyxa123/chess-analysis-pro](https://github.com/qyxa123/chess-analysis-pro)

---

⭐ 如果这个项目对你有帮助，请给个Star支持一下！

## 项目结构

```
src/
├── components/          # React 组件
│   ├── Layout.tsx      # 主布局
│   ├── ChessBoard.tsx  # 棋盘组件
│   ├── GameOverview.tsx # 对局概览
│   ├── CoachPanel.tsx  # 教练面板
│   ├── GameControls.tsx # 游戏控制
│   └── AnalysisPanel.tsx # 分析面板
├── pages/              # 页面组件
│   ├── GameInput.tsx   # 对局导入页
│   ├── GameReview.tsx  # 对局回顾页
│   └── SelfAnalysis.tsx # 自助分析页
├── services/           # 服务层
│   └── engineService.ts # 引擎分析服务
├── store/              # 状态管理
│   └── gameStore.ts    # 游戏状态
└── main.tsx           # 应用入口
```

## 使用说明

1. **导入对局**: 在首页粘贴 PGN 或 FEN 格式的对局数据，或使用示例对局
2. **开始分析**: 系统自动分析对局并生成详细报告
3. **查看概览**: 浏览准确度评分、局势图和走法统计
4. **逐步回顾**: 使用控制按钮浏览每一步，或跳转到关键步
5. **教练指导**: 查看虚拟教练的详细解释和建议
6. **重试功能**: 对于失误步骤，可以尝试找到更好的走法
7. **开局学习**: 在开局阶段查看理论走法和统计数据
8. **保存对局**: 将分析过的对局保存到个人收藏夹
9. **自助分析**: 切换到分析模式进行详细研究

## 🎯 Chess.com 风格特性

### 界面设计
- **专业评估条**: 垂直显示的评估条，实时反映局面优势
- **现代化布局**: 12列网格系统，完美复制 Chess.com 的布局
- **走法列表**: 专业的走法记录显示，支持点击跳转
- **引擎面板**: 多变例引擎分析，显示深度、节点数和用时
- **准确度显示**: 专业的准确度评分和等级系统

## 核心功能详解

### 🎯 Game Review（对局回顾）
- **智能串讲**: 自动跳转到关键步骤，避免逐步强制浏览
- **虚拟教练**: 将引擎评估转化为易懂的人类语言
- **可视化标注**: 棋盘上的箭头、高亮和颜色编码
- **Retry 系统**: 交互式练习，让用户重新尝试失误步骤
- **音频朗读**: 支持教练解释的语音播放

### 📊 分析系统
- **10种走法分类**: 从 Brilliant 到 Blunder 的完整评级
- **准确度评分**: 0-100分制，类似考试评分
- **局势曲线**: 实时显示双方优势变化
- **威胁检测**: 识别和解释战术威胁
- **后续变化**: 展示可能的后续走法序列

### 🔧 高级功能
- **开局探索器**: 显示理论走法、胜率统计和大师建议
- **对局库**: 保存、分类和管理个人对局收藏
- **设置系统**: 丰富的个性化选项
- **导出功能**: 支持分析报告和PGN导出
- **智能威胁分析**: 根据局面类型生成相关威胁提示

## 开发计划

### 已完成 ✅
- 基础项目架构
- 对局导入功能（FEN/PGN）
- **Chess.com 风格的界面设计**
- **专业的评估条组件**
- **完整的走法分类系统（10种类型）**
- **智能虚拟教练系统**
- **详细的对局概览（准确度、局势图、统计）**
- **关键步导航系统**
- **Retry 功能（重新尝试走法）**
- **专业的设置面板**
- **开局探索器**
- **引擎分析面板（多变例支持）**
- **走法列表组件**
- **对局保存和收藏系统**
- **键盘快捷键支持**
- **智能威胁分析**
- **响应式设计**

### 待实现 🚧
- 集成真实的 Stockfish.js 引擎（当前使用模拟引擎）
- 完善音频朗读功能
- 开局数据库API集成
- 导出分析报告功能
- 更多图表和统计
- 战术题生成功能

### 未来增强 🔮
- 多语言支持
- 主题定制
- 移动端适配
- 在线对战集成
- AI 教练升级

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License