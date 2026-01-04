import { Chess } from 'chess.js'

export interface EngineEvaluation {
  evaluation: number
  bestMove: string
  pv: string[] // Principal variation
  depth: number
  nodes: number
  time: number
}

class StockfishEngine {
  private worker: Worker | null = null
  private isReady = false
  private pendingCommands: Array<{ command: string; resolve: (value: any) => void }> = []

  async initialize(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        // 在生产环境中，你需要从 CDN 或本地加载 Stockfish
        // 这里使用一个模拟的 Worker 来演示
        this.worker = new Worker(
          URL.createObjectURL(
            new Blob([this.getStockfishWorkerCode()], { type: 'application/javascript' })
          )
        )

        this.worker.onmessage = (event) => {
          const message = event.data
          
          if (message === 'readyok') {
            this.isReady = true
            resolve()
          } else if (message.startsWith('bestmove')) {
            this.handleBestMove(message)
          } else if (message.startsWith('info')) {
            this.handleInfo(message)
          }
        }

        this.worker.onerror = (error) => {
          reject(error)
        }

        // 初始化引擎
        this.sendCommand('uci')
        this.sendCommand('isready')
      } catch (error) {
        reject(error)
      }
    })
  }

  private getStockfishWorkerCode(): string {
    // 这是一个模拟的 Stockfish Worker
    // 在实际项目中，你应该使用真正的 Stockfish.js
    return `
      let isReady = false;
      let analyzing = false;
      
      self.onmessage = function(e) {
        const command = e.data;
        
        if (command === 'uci') {
          self.postMessage('id name Stockfish 16');
          self.postMessage('id author T. Romstad, M. Costalba, J. Kiiski, G. Linscott');
          self.postMessage('uciok');
        } else if (command === 'isready') {
          isReady = true;
          self.postMessage('readyok');
        } else if (command.startsWith('position')) {
          // 设置局面
        } else if (command.startsWith('go')) {
          // 开始分析
          analyzing = true;
          
          // 模拟分析过程
          setTimeout(() => {
            const evaluation = (Math.random() - 0.5) * 4;
            const moves = ['e2e4', 'g1f3', 'f1c4', 'e1g1', 'd2d3'];
            const bestMove = moves[Math.floor(Math.random() * moves.length)];
            
            self.postMessage(\`info depth 15 score cp \${Math.round(evaluation * 100)} nodes 1000000 time 1000 pv \${bestMove} e7e5\`);
            self.postMessage(\`bestmove \${bestMove}\`);
            analyzing = false;
          }, 1000 + Math.random() * 2000);
        } else if (command === 'stop') {
          analyzing = false;
        }
      };
    `
  }

  private sendCommand(command: string): void {
    if (this.worker) {
      this.worker.postMessage(command)
    }
  }

  private handleBestMove(message: string): void {
    // 处理最佳走法响应
    const parts = message.split(' ')
    const bestMove = parts[1]
    
    // 通知等待的命令
    if (this.pendingCommands.length > 0) {
      const pending = this.pendingCommands.shift()
      if (pending) {
        pending.resolve({ bestMove })
      }
    }
  }

  private handleInfo(message: string): void {
    // 解析引擎信息
    const parts = message.split(' ')
    let evaluation = 0
    let depth = 0
    let nodes = 0
    let time = 0
    let pv: string[] = []

    for (let i = 0; i < parts.length; i++) {
      if (parts[i] === 'score') {
        if (parts[i + 1] === 'cp') {
          evaluation = parseInt(parts[i + 2]) / 100
        } else if (parts[i + 1] === 'mate') {
          evaluation = parseInt(parts[i + 2]) > 0 ? 10 : -10
        }
      } else if (parts[i] === 'depth') {
        depth = parseInt(parts[i + 1])
      } else if (parts[i] === 'nodes') {
        nodes = parseInt(parts[i + 1])
      } else if (parts[i] === 'time') {
        time = parseInt(parts[i + 1])
      } else if (parts[i] === 'pv') {
        pv = parts.slice(i + 1)
        break
      }
    }

    // 存储最新的评估信息
    this.lastEvaluation = {
      evaluation,
      bestMove: pv[0] || '',
      pv,
      depth,
      nodes,
      time
    }
  }

  private lastEvaluation: EngineEvaluation | null = null

  async evaluatePosition(fen: string, depth: number = 15): Promise<EngineEvaluation> {
    if (!this.isReady) {
      throw new Error('Engine not ready')
    }

    return new Promise((resolve) => {
      this.pendingCommands.push({
        command: 'go',
        resolve: (result) => {
          resolve(this.lastEvaluation || {
            evaluation: 0,
            bestMove: 'e2e4',
            pv: ['e2e4'],
            depth: 15,
            nodes: 1000000,
            time: 1000
          })
        }
      })

      this.sendCommand(`position fen ${fen}`)
      this.sendCommand(`go depth ${depth}`)
    })
  }

  async analyzeGame(game: Chess, depth: number = 15): Promise<EngineEvaluation[]> {
    const moves = game.history({ verbose: true })
    const evaluations: EngineEvaluation[] = []
    
    const tempGame = new Chess()
    
    for (let i = 0; i <= moves.length; i++) {
      try {
        const evaluation = await this.evaluatePosition(tempGame.fen(), depth)
        evaluations.push(evaluation)
        
        if (i < moves.length) {
          tempGame.move(moves[i])
        }
      } catch (error) {
        console.error('Analysis error:', error)
        // 使用默认评估
        evaluations.push({
          evaluation: 0,
          bestMove: 'e2e4',
          pv: ['e2e4'],
          depth,
          nodes: 0,
          time: 0
        })
      }
    }

    return evaluations
  }

  destroy(): void {
    if (this.worker) {
      this.worker.terminate()
      this.worker = null
    }
    this.isReady = false
    this.pendingCommands = []
  }
}

// 单例模式
let engineInstance: StockfishEngine | null = null

export const getStockfishEngine = async (): Promise<StockfishEngine> => {
  if (!engineInstance) {
    engineInstance = new StockfishEngine()
    await engineInstance.initialize()
  }
  return engineInstance
}

export const destroyStockfishEngine = (): void => {
  if (engineInstance) {
    engineInstance.destroy()
    engineInstance = null
  }
}