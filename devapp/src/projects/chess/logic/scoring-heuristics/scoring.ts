import ChessBoard from "../game/board"
import { Color, Piece } from '../../models/Piece'
import Int64 from "../../../../logic/Int64"

const PIECE_TYPES: Piece[] = ['P', 'N', 'B', 'R', 'Q', 'K']

function popcount32(x: number): number {
    x = x - ((x >>> 1) & 0x55555555)
    x = (x & 0x33333333) + ((x >>> 2) & 0x33333333)
    return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24
}

function popcount64(bb: Int64): number {
    return popcount32(bb.low) + popcount32(bb.high)
}

export function calculatePiecesScore(board: ChessBoard, color: Color) {
    const piecesByType = board._data._bitboards[color]
    return (
        popcount64(piecesByType['P']) +
        popcount64(piecesByType['N']) * 3 +
        popcount64(piecesByType['B']) * 3 +
        popcount64(piecesByType['R']) * 5 +
        popcount64(piecesByType['Q']) * 9
    )
}

export function calculatePositionalScore(board: ChessBoard, color: Color) {
    const piecesByType = board._data._bitboards[color]
    const isWhite = color === 'white'
    let positionalScore = 0
    for (let p = 0; p < PIECE_TYPES.length; p++) {
        const piece = PIECE_TYPES[p]
        const table = squareTable[piece]
        const bb = piecesByType[piece]
        if (bb.low !== 0 || bb.high !== 0) {
            bb.forEachBit((i) => {
                positionalScore += table[isWhite ? 63 - i : i]
            })
        }
    }
    return positionalScore
}

const POSITION_WEIGTH = 0.03

export function calculateScoreOfColor(board: ChessBoard, color: Color) {
    let scoreOfColor = calculatePiecesScore(board, color)
    scoreOfColor += (calculatePositionalScore(board, color) * POSITION_WEIGTH)
    return scoreOfColor
}

export function calculateScoreDelta(color: Color, board: ChessBoard) {
    if (color === 'white') return calculateScoreOfColor(board, 'white') - calculateScoreOfColor(board, 'black')
    return calculateScoreOfColor(board, 'black') - calculateScoreOfColor(board, 'white')
}

export function calculateOverallScoreDelta(board: ChessBoard) {
    return calculateScoreOfColor(board, 'white') - calculateScoreOfColor(board, 'black')
}


const squareTable: { [key: string] : number[] } = {
    'P': [
            0, 0, 0, 0, 0, 0, 0, 0,
            50, 50, 50, 50, 50, 50, 50, 50,
            10, 10, 20, 30, 30, 20, 10, 10,
            5, 5, 10, 25, 25, 10, 5, 5,
            0, 0, 0, 20, 20, 0, 0, 0,
            5, -5, -10, 0, 0, -10, -5, 5,
            5, 10, 10, -20, -20, 10, 10, 5,
            0, 0, 0, 0, 0, 0, 0, 0
    ],
    'N':  [
            -50, -40, -30, -30, -30, -30, -40, -50,
            -40, -20, 0, 0, 0, 0, -20, -40,
            -30, 0, 10, 15, 15, 10, 0, -30,
            -30, 5, 15, 20, 20, 15, 5, -30,
            -30, 0, 15, 20, 20, 15, 0, -30,
            -30, 5, 10, 15, 15, 10, 5, -30,
            -40, -20, 0, 5, 5, 0, -20, -40,
            -50, -40, -30, -30, -30, -30, -40, -50
    ],
    'B': [
            -20, -10, -10, -10, -10, -10, -10, -20,
            -10, 0, 0, 0, 0, 0, 0, -10,
            -10, 0, 5, 10, 10, 5, 0, -10,
            -10, 5, 5, 10, 10, 5, 5, -10,
            -10, 0, 10, 10, 10, 10, 0, -10,
            -10, 10, 10, 10, 10, 10, 10, -10,
            -10, 5, 0, 0, 0, 0, 5, -10,
            -20, -10, -10, -10, -10, -10, -10, -20
    ],
    'R': [
            0, 0, 0, 5, 5, 0, 0, 0,
            -5, 0, 0, 0, 0, 0, 0, -5,
            -5, 0, 0, 0, 0, 0, 0, -5,
            -5, 0, 0, 0, 0, 0, 0, -5,
            -5, 0, 0, 0, 0, 0, 0, -5,
            -5, 0, 0, 0, 0, 0, 0, -5,
            5, 10, 10, 10, 10, 10, 10, 5,
            0, 0, 0, 0, 0, 0, 0, 0
    ],
    'Q': [
            -20, -10, -10, -5, -5, -10, -10, -20,
            -10, 0, 0, 0, 0, 0, 0, -10,
            -10, 5, 5, 5, 5, 5, 0, -10,
            0, 0, 5, 5, 5, 5, 0, -5,
            -5, 0, 5, 5, 5, 5, 0, -5,
            -10, 0, 5, 5, 5, 5, 0, -10,
            -10, 0, 0, 0, 0, 0, 0, -10,
            -20, -10, -10, -5, -5, -10, -10, -20
    ],
    'K': [
            -30, -40, -40, -50, -50, -40, -40, -30,
            -30, -40, -40, -50, -50, -40, -40, -30,
            -30, -40, -40, -50, -50, -40, -40, -30,
            -30, -40, -40, -50, -50, -40, -40, -30,
            -20, -30, -30, -40, -40, -30, -30, -20,
            -10, -20, -20, -20, -20, -20, -20, -10,
            20, 20, 0, 0, 0, 0, 20, 20,
            20, 30, 10, 0, 0, 10, 30, 20
    ], 'K_endgame': [ // King (Endgame)
        -50, -30, -30, -30, -30, -30, -30, -50,
        -30, -30, 0, 0, 0, 0, -30, -30,
        -30, -10, 20, 30, 30, 20, -10, -30,
        -30, -10, 30, 40, 40, 30, -10, -30,
        -30, -10, 30, 40, 40, 30, -10, -30,
        -30, -10, 20, 30, 30, 20, -10, -30,
        -30, -20, -10, 0, 0, -10, -20, -30,
        -50, -40, -30, -20, -20, -30, -40, -50
    ]
};