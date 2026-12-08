import { useState, useEffect } from 'react'
import styles from './BoardView.module.css'
import ChessBoard from './logic/game/board'
import { Color, Piece, PromotablePiece } from './models/Piece'
import { IconChessBishopFilled, IconChessFilled, IconChessKingFilled, IconChessKnightFilled, IconChessQueenFilled, IconChessRookFilled } from '@tabler/icons-react'
import Engine from './engine'
import { DEFAULT_BOARD } from './constants/fen'
import { getLegalMoveIndicesAtIndex, getMove } from './logic/move-generation/moves'

const checkSound = new Audio('move-check.mp3')

const playCheckSound = () => {
  checkSound.play().catch(() => {})
}

const iconsLookup: Record<Piece, JSX.Element> = {
  'P': <IconChessFilled />,
  'N': <IconChessKnightFilled />,
  'B': <IconChessBishopFilled />,
  'R': <IconChessRookFilled />,
  'Q': <IconChessQueenFilled />,
  'K': <IconChessKingFilled />
}

const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1']
const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']

const engine = new Engine()

type GameState = {
  isOver: boolean
  winner: Color | null
}

export const Board = () => {
  const [board, setBoard] = useState<ChessBoard>(() => new ChessBoard(DEFAULT_BOARD))
  const [playerColor, setPlayerColor] = useState<Color>('white')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [history, setHistory] = useState<string[]>([])
  const [isPromoting, setIsPromoting] = useState<boolean>(false)
  const [promotionSquare, setPromotionSquare] = useState<number | null>(null)
  const [possibleMoves, setPossibleMoves] = useState<number[]>([])
  const [isBotActive, setIsBotActive] = useState(true)
  const [isBotThinking, setIsBotThinking] = useState(false)
  const [gameState, setGameState] = useState<GameState>({ isOver: false, winner: null })

  const evaluateGameState = (currentBoard: ChessBoard, moverColor: Color): boolean => {
    if (currentBoard.isCheckState()) {
      playCheckSound()
    }
    if (currentBoard.isCheckmateState()) {
      setGameState({ isOver: true, winner: moverColor })
      return true
    }
    if (currentBoard.isStalemate()) {
      setGameState({ isOver: true, winner: null })
      return true
    }
    return false
  }

  const triggerBotMove = (currentBoard: ChessBoard, botColor: Color) => {
    setIsBotThinking(true)
    // setTimeout lets React paint the human's move before the synchronous engine search runs
    setTimeout(() => {
      const nextBoard = currentBoard.clone()
      const result = engine.findDeepeningOptimalMove(nextBoard, botColor)
      if (result.move != null) {
        setHistory(prev => [...prev, currentBoard.save()])
        result.move.apply(nextBoard)
        evaluateGameState(nextBoard, botColor)
        setBoard(nextBoard)
      } else {
        evaluateGameState(nextBoard, nextBoard.flipColor(botColor))
      }
      setIsBotThinking(false)
    }, 0)
  }

  useEffect(() => {
    if (
      isBotActive &&
      playerColor === 'black' &&
      history.length === 0 &&
      board._data._turn === 'white' &&
      !gameState.isOver &&
      !isBotThinking
    ) {
      triggerBotMove(board, 'white')
    }
  }, [isBotActive, playerColor, history.length, gameState.isOver])

  const handlePieceClick = (targetIndex: number) => {
    if (gameState.isOver || isPromoting || isBotThinking) return

    if (selectedIndex === null) {
      setSelectedIndex(targetIndex)
    } else if (selectedIndex === targetIndex) {
      setSelectedIndex(null)
    } else {
      const legalMoves = getLegalMoveIndicesAtIndex(board, selectedIndex)
      if (legalMoves.includes(targetIndex)) {
        const nextBoard = board.clone()
        const moverColor = nextBoard._data._turn
        const move = getMove(nextBoard, selectedIndex, targetIndex)
        setHistory(prev => [...prev, board.save()])
        move.apply(nextBoard)
        setBoard(nextBoard)
        setPossibleMoves([])
        setSelectedIndex(null)

        if (nextBoard.isAwaitingPromotionState()) {
          setPromotionSquare(move.to)
          setIsPromoting(true)
          return
        }

        const isOver = evaluateGameState(nextBoard, moverColor)
        if (!isOver && isBotActive) {
          triggerBotMove(nextBoard, nextBoard._data._turn)
        }
      } else {
        setSelectedIndex(targetIndex)
      }
    }
  }

  useEffect(() => {
    if (selectedIndex != null) {
      setPossibleMoves(getLegalMoveIndicesAtIndex(board, selectedIndex))
    } else {
      setPossibleMoves([])
    }
  }, [board, selectedIndex])

  const handlePromotion = (piece: PromotablePiece) => {
    if (promotionSquare === null) return
    const nextBoard = board.clone()
    const moverColor = nextBoard.flipColor(nextBoard._data._turn)
    nextBoard.applyPromotion(promotionSquare, piece)
    setBoard(nextBoard)
    setIsPromoting(false)
    setPromotionSquare(null)

    const isOver = evaluateGameState(nextBoard, moverColor)
    if (!isOver && isBotActive) {
      triggerBotMove(nextBoard, nextBoard._data._turn)
    }
  }

  const handleNextClick = () => {
    if (gameState.isOver || isPromoting || isBotThinking) return
    triggerBotMove(board, board._data._turn)
  }

  const handlePreviousClick = () => {
    if (history.length === 0 || isBotThinking) return
    const previousFen = history[history.length - 1]
    setHistory(prev => prev.slice(0, -1))
    setBoard(new ChessBoard(previousFen))
    setSelectedIndex(null)
    setPossibleMoves([])
    setIsPromoting(false)
    setPromotionSquare(null)
    setGameState({ isOver: false, winner: null })
  }

  const handleRestartClick = () => {
    if (isBotThinking) return
    setGameState({ isOver: false, winner: null })
    setSelectedIndex(null)
    setPossibleMoves([])
    setIsPromoting(false)
    setPromotionSquare(null)
    setHistory([])
    setBoard(new ChessBoard(DEFAULT_BOARD))
  }

  const boardView = board.toBoardView()
  const promotingColor = board.flipColor(board._data._turn)

  return (
    <div className={styles['chess-container']}>
      <div className={styles['chess-modal-container']}>
        {isPromoting && (
          <div className={styles['chess-modal']}>
            <div onClick={() => handlePromotion('N')} className={styles[`chess-promotion-choice-${promotingColor}`]}><IconChessKnightFilled /></div>
            <div onClick={() => handlePromotion('B')} className={styles[`chess-promotion-choice-${promotingColor}`]}><IconChessBishopFilled /></div>
            <div onClick={() => handlePromotion('R')} className={styles[`chess-promotion-choice-${promotingColor}`]}><IconChessRookFilled /></div>
            <div onClick={() => handlePromotion('Q')} className={styles[`chess-promotion-choice-${promotingColor}`]}><IconChessQueenFilled /></div>
          </div>
        )}
        {gameState.isOver && (
          <div className={styles['chess-modal']}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div>
                <p>
                  Game over.
                  <br />
                  {gameState.winner === null ? 'Stalemate.' : `${gameState.winner} won.`}
                </p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <button className={styles['chessboard-control']} onClick={handleRestartClick}>Restart</button>
              </div>
            </div>
          </div>
        )}
        <div className={styles['chessboard-controls']}>
          <button className={isBotActive ? styles['chessboard-control-active'] : styles['chessboard-control']} onClick={() => {
            setIsBotActive(prev => !prev)
          }}>Bot: {isBotActive ? 'On' : 'Off'}
          </button>
          <button className={playerColor === 'black' ? styles['chessboard-control-active'] : styles['chessboard-control']} onClick={() => {
            setPlayerColor(prev => board.flipColor(prev))
          }}>Color: {playerColor}</button>
        </div>
        <div className={styles['board-container']}>
          <div className={styles['board-wrapper']}>
            <div className={styles['board-main']}>
              <div className={styles['rank-labels']} aria-hidden="true">
                {RANKS.map(rank => (
                  <span key={rank} className={styles['rank-label']}>{rank}</span>
                ))}
              </div>
              <div className={styles.board}>
                {boardView.map((row, i) =>
                  row.map((square, j) => {
                    const pieceStyle = square.color === 'black' ? styles.black : styles.white
                    const squareStyle = `${styles.square} ${((j + i) % 2) === 0 ? styles['square-white'] : styles['square-black']}`
                    let className = `${pieceStyle} ${squareStyle}`
                    if (selectedIndex === square.index) {
                      className += ` ${styles['selected-square']}`
                    }
                    if (possibleMoves.includes(square.index)) {
                      className += ` ${styles['candidate-move']}`
                    }
                    return (
                      <div key={`${i}_${j}`} onClick={() => handlePieceClick(square.index)} className={className}>
                        {square.piece != null && iconsLookup[square.piece]}
                      </div>
                    )
                  })
                )}
              </div>
            </div>
            <div className={styles['notation']} aria-hidden="true">
              {FILES.map(col => (
                <div className={styles['notation-col']} key={col}><span>{col}</span></div>
              ))}
            </div>
          </div>
        </div>
        <div className={styles['chessboard-controls']}>
          <button className={styles['chessboard-control']} onClick={handlePreviousClick} disabled={history.length === 0 || isBotThinking}>Undo</button>
          <button className={styles['chessboard-control']} onClick={handleNextClick} disabled={gameState.isOver || isPromoting || isBotThinking}>Next</button>
          <button className={styles['chessboard-control']} onClick={() => {
            navigator.clipboard.writeText(board.save())
          }}>Copy</button>
        </div>
      </div>
    </div>
  )
}
