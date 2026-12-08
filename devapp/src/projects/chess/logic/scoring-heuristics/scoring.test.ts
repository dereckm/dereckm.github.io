import { expect, test } from 'vitest'

import ChessBoard from "../game/board"
import { DEFAULT_BOARD } from "../../constants/fen"
import { calculateOverallScoreDelta, calculatePiecesScore, calculateScoreDelta } from "./scoring"

test('should calculate white pieces score correctly', () => {
    const board = new ChessBoard(DEFAULT_BOARD)
    const score = calculatePiecesScore(board, 'white')
    expect(score).toBe(39)
})

test('should calculate black pieces score correctly', () => {
    const board = new ChessBoard(DEFAULT_BOARD)
    const score = calculatePiecesScore(board, 'black')
    expect(score).toBe(39)
})

test('should reflect material advantage accurately', () => {
    const board = new ChessBoard('4k3/8/8/8/8/8/8/3QK3 w - - 0 1')
    expect(calculatePiecesScore(board, 'white')).toBe(9)
    expect(calculatePiecesScore(board, 'black')).toBe(0)
    expect(calculateScoreDelta('white', board)).toBeGreaterThan(8)
    expect(calculateScoreDelta('black', board)).toBeLessThan(-8)
})

test('should find no delta when same pieces in same position', () => {
    const board = new ChessBoard(DEFAULT_BOARD)
    const score = calculateOverallScoreDelta(board)
    expect(score).toBe(0)
})