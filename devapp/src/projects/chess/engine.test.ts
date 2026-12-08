import { expect, test } from 'vitest'
import ChessBoard from "./logic/game/board"
import { SQUARE_INDEX } from "./constants/squares"
import Engine from "./engine"

test('should not sacrifice with no gain', () => {
    const board = new ChessBoard('8/8/8/KN6/8/8/1q6/1k6 b - 0 14')
    const engine = new Engine()
    const bestMove = engine.findBestMove(board, 'black', 2)
    expect(bestMove.move?.to).not.toBe(38)
})

test('should find mate in one', () => {
    const board = new ChessBoard('8/8/7R/8/8/2K5/8/2k5 w - 0 21')
    const engine = new Engine()
    const bestMove = engine.findBestMove(board, 'white', 2)
    expect(bestMove.move?.from).toBe(SQUARE_INDEX.h6)
    expect(bestMove.move?.to).toBe(SQUARE_INDEX.h1)
})

test('should eat free piece to get out of check', () => {
    const board = new ChessBoard('8/8/1R6/8/8/2K5/1q6/2k5 w - 0 8')
    const engine = new Engine()
    const bestMove = engine.findBestMove(board, 'white', 2)
    expect(bestMove.move?.from).toBe(SQUARE_INDEX.b6)
    expect(bestMove.move?.to).toBe(SQUARE_INDEX.b2)
})

test('should eat free piece to get out of check', () => {
    const board = new ChessBoard('8/8/1r6/8/8/2k5/1Q6/2K5 b - 0 10')
    const engine = new Engine()
    const bestMove = engine.findBestMove(board, 'black', 2)
    expect(bestMove.move?.from).toBe(SQUARE_INDEX.b6)
    expect(bestMove.move?.to).toBe(SQUARE_INDEX.b2)
})

test('should promote pawn to queen when promotion is available', () => {
    const board = new ChessBoard('7k/1P6/8/8/8/8/8/4K3 w - - 0 1')
    const engine = new Engine()
    const bestMove = engine.findBestMove(board, 'white', 1)
    expect(bestMove.move?.from).toBe(SQUARE_INDEX.b7)
    expect(bestMove.move?.to).toBe(SQUARE_INDEX.b8)
    expect(bestMove.move?.promotingTo).toBe('Q')
})

test('should return null move and score 0 on stalemate', () => {
    const board = new ChessBoard('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1')
    const engine = new Engine()
    const result = engine.findBestMove(board, 'black', 2)
    expect(result.move).toBeNull()
    expect(result.score).toBe(0)
})

test('should avoid stalemating when winning', () => {
    const board = new ChessBoard('7k/8/5KQ1/8/8/8/8/8 w - - 0 1')
    const engine = new Engine()
    const result = engine.findBestMove(board, 'white', 2)
    expect(result.move).not.toBeNull()
    result.move!.apply(board)
    expect(board.isStalemate()).toBe(false)
})

test('findDeepeningOptimalMove returns legal move within timeout', () => {
    const board = new ChessBoard('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1')
    const engine = new Engine()
    const start = Date.now()
    const result = engine.findDeepeningOptimalMove(board, 'black', 150)
    const elapsed = Date.now() - start
    expect(result.move).not.toBeNull()
    expect(elapsed).toBeLessThan(1000)
})