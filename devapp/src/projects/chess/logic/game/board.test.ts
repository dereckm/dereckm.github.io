import { expect, test } from 'vitest'
import ChessBoard from './board'
import { SQUARE_INDEX } from '../../constants/squares'
import { getLegalMoveIndicesAtIndex, getMove } from '../move-generation/moves'

test('will consider promotion', () => {
    const board = setUp('8/1P6/8/2p5/4P3/8/P1P5/8 w - - 0 0')
    const move = getMove(board, 54, 62)
    move.apply(board)
    const isPromotion = board.isAwaitingPromotionState()
    expect(true).toBe(isPromotion)
})

test('king cannot move towards another king', () => {
    const board = setUp('7p/1P6/4K3/2p5/4Pk2/8/P1P5/8 w - - 0 0')
    const moves = getLegalMoveIndicesAtIndex(board, 43)
    expect(moves.length).toBe(6)
})

test('king moves should generate correctly', () => {
    const board = setUp('7p/1P6/4K3/2p3k1/4P3/8/P1P5/8 b - - 0 0')
    const moves = getLegalMoveIndicesAtIndex(board, 33)
    expect(moves.length).toBe(6)
    expect(moves).toContain(24)
})


test('pawns should not capture via going out of bounds', () => {
    const board = setUp('rnbqkb1r/pppppppp/5n2/P7/8/8/1PPPPPPP/RNBQKBNR b - - 0 0')
    const moves = getLegalMoveIndicesAtIndex(board, 48)
    expect(moves.length).toBe(2)
})

test('check moves should not have side effects', () => {
    const board = setUp('2b5/1p2k2r/r2qp2n/p1pP1p1N/P2B4/3PR1PB/3KP2P/1N4QR w - - 0 0')
    const pieces = board.getPiecesForColor('white')
    getLegalMoveIndicesAtIndex(board, 32)
    getLegalMoveIndicesAtIndex(board, 17)
    expect(board._data._turn).toBe('white')
})

test('rook should not go through a pawn', () => {
    const board = setUp('2b5/1p2k2r/r7/p4p2/P2P1N2/3K4/4P2P/1N5Q b - - 0 0')
    const pieces = board.getPiecesForColor('black')
    const moves = getLegalMoveIndicesAtIndex(board, 48)
    expect(moves.length).toBe(8)
    expect(moves).not.toContain(0)
})

test('rook should be able to reach the edge', () => {
    const board = setUp('2b5/1p2k2r/r7/p4p2/P2P1N2/3K4/4P2P/1N5Q b - - 0 0')
    const pieces = board.getPiecesForColor('black')
    const moves = getLegalMoveIndicesAtIndex(board, 47)
    expect(moves.length).toBe(9)
    expect(moves).toContain(63)
})

test('should allow white king-side castling', () => {
    const board = setUp('rb1qk1br/pppppppp/3n4/8/8/4NP2/PPQPPBPP/RBN1K2R w Kkq - 0 0')
    const pieces = board.getPiecesForColor('white')
    const moves = getLegalMoveIndicesAtIndex(board, 3)
    expect(moves.length).toBe(3)
    expect(moves).toContain(1)
})

test('should apply white king-side castling correctly', () => {
    const board = setUp('rb1qk1br/pppppppp/3n4/8/8/4NP2/PPQPPBPP/RBN1K2R w Kkq - 0 0')
    const move = getMove(board, 3, 1)
    move.apply(board)
    const newState = board.save()
    expect(newState).toBe('rb1qk1br/pppppppp/3n4/8/8/4NP2/PPQPPBPP/RBN2RK1 b kq - 1 1')
})

test('should allow white queen-side castling', () => {
    const board = setUp('rb3kbr/pppp1ppp/3n1q2/4p3/8/P2NNP2/BPQPPBPP/R3K2R w KQk - 0 0')
    const pieces = board.getPiecesForColor('white')
    const moves = getLegalMoveIndicesAtIndex(board, 3)
    expect(moves.length).toBe(4)
    expect(moves).toContain(5)
})

test('should apply white queen-side castling correctly', () => {
    const board = setUp('rb3kbr/pppp1ppp/3n1q2/4p3/8/P2NNP2/BPQPPBPP/R3K2R w KQk - 0 0')
    const move = getMove(board, 3, 5)
    move.apply(board)
    const newState = board.save()
    expect(newState).toBe('rb3kbr/pppp1ppp/3n1q2/4p3/8/P2NNP2/BPQPPBPP/2KR3R b k - 1 1')
})

test('should allow black king-side castling', () => {
  const board = new ChessBoard('rnbqk2r/pppp1ppp/3bpn2/8/4P3/5PPP/PPPP4/RNBQKBNR b KQkq - 0 0')
  const pieces = board.getPiecesForColor('black')
  const moves = getLegalMoveIndicesAtIndex(board, SQUARE_INDEX.e8)
  expect(moves.length).toBe(3)
  expect(moves).toContain(SQUARE_INDEX.g8)  
})

test('should apply black king-side castling correctly', () => {
    const board = new ChessBoard('rnbqk2r/pppp1ppp/3bpn2/8/4P3/5PPP/PPPP4/RNBQKBNR b KQkq - 0 0')
    const move = getMove(board, SQUARE_INDEX.e8, SQUARE_INDEX.g8)
    move.apply(board)
    const newState = board.save()
    expect(newState).toBe('rnbq1rk1/pppp1ppp/3bpn2/8/4P3/5PPP/PPPP4/RNBQKBNR w KQ - 1 0')
  })

  test('should allow black queen-side castling', () => {
    const board = new ChessBoard('r3kbnr/pppqpppp/2np4/5b2/8/1PPPPP2/P5PP/RNBQKBNR b KQkq - 0 0')
    const pieces = board.getPiecesForColor('black')
    const moves = getLegalMoveIndicesAtIndex(board, SQUARE_INDEX.e8)
    expect(moves.length).toBe(2)
    expect(moves).toContain(SQUARE_INDEX.c8)  
  })

  test('should allow en-passant', () => {
    const board = new ChessBoard('rnbqkbnr/pp1p1ppp/2p5/4pP2/8/8/PPPPP1PP/RNBQKBNR w KQkq e6 - 0 0')
    const pieces = board.getPiecesForColor('white')
    const moves = getLegalMoveIndicesAtIndex(board, SQUARE_INDEX.f5)
    expect(moves.length).toBe(2)
    expect(moves).toContain(SQUARE_INDEX.e6)
  })

  test('should apply en-passant correctly', () => {
    const board = new ChessBoard('rnbqkbnr/pp1p1ppp/2p5/4pP2/8/8/PPPPP1PP/RNBQKBNR w KQkq e6 - 0 0')
    const move = getMove(board, SQUARE_INDEX.f5, SQUARE_INDEX.e6)
    move.apply(board)
    const newState = board.save()
    expect(newState).toBe('rnbqkbnr/pp1p1ppp/2p1P3/8/8/8/PPPPP1PP/RNBQKBNR b KQkq - 0 1')
  })

  test('should have moves left to play', () => {
    const board = new ChessBoard('5rk1/1pp2ppp/5qb1/4P3/1n4P1/2NP3N/1PpBB2P/r1K2RR1 w - - 1 19')
    const moves = getLegalMoveIndicesAtIndex(board, SQUARE_INDEX.c3)
    expect(moves.length).toBe(1)
  })

  test('should consider checkmate correctly', () => {
    const board = new ChessBoard('2kr4/1pp2p1p/5p2/4p3/4b3/4q3/7P/3K4 w - - 2 27')
    const isCheckmate = board.isCheckmateState()
    expect(isCheckmate).toBe(true)
  })

  test('should not trigger en-passant logic', () => {
    const board = new ChessBoard('rnbqkbnr/ppppp1pp/8/4Pp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 2')
    const move = getMove(board, 8, 16)
    move.apply(board)
    const state = board.save()
    expect(state).toBe('rnbqkbnr/ppppp1pp/8/4Pp2/8/7P/PPPP1PP1/RNBQKBNR b KQkq - 0 3')
  })

  test('should consider pieces taken for castling rights', () => {
    const board = new ChessBoard('rnb1kbnr/pp1p1ppp/2p5/4pP2/8/4P2N/PPPPB1QP/RNBQK3 w KQkq - 0 3')
    const move = getMove(board, SQUARE_INDEX.g2, SQUARE_INDEX.h1)
    move.apply(board)
    expect(board._data._hasWhiteKingSideCastleRight).toBe(false)
  })

  test('detects pawn check on white king on ranks 1 and 2', () => {
    const rank1 = new ChessBoard('4k3/8/8/8/8/8/3p4/4K3 w - - 0 1')
    expect(rank1.isCheckState()).toBe(true)

    const rank2 = new ChessBoard('4k3/8/8/8/8/5p2/4K3/8 w - - 0 1')
    expect(rank2.isCheckState()).toBe(true)
  })

  test('detects pawn check on black king on ranks 7 and 8', () => {
    const rank8 = new ChessBoard('4k3/3P4/8/8/8/8/8/4K3 b - - 0 1')
    expect(rank8.isCheckState()).toBe(true)

    const rank7 = new ChessBoard('8/4k3/5P2/8/8/8/8/4K3 b - - 0 1')
    expect(rank7.isCheckState()).toBe(true)
  })

  test('detects stalemate correctly', () => {
    const stalemateBoard = new ChessBoard('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1')
    expect(stalemateBoard.isCheckState()).toBe(false)
    expect(stalemateBoard.isCheckmateState()).toBe(false)
    expect(stalemateBoard.isStalemate()).toBe(true)

    const checkmateBoard = new ChessBoard('2kr4/1pp2p1p/5p2/4p3/4b3/4q3/7P/3K4 w - - 2 27')
    expect(checkmateBoard.isStalemate()).toBe(false)
  })

  test('supports black en passant capture and undo cleanly', () => {
    const initialFen = 'rnbqkbnr/ppp1pppp/8/8/3pP3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 2'
    const board = new ChessBoard(initialFen)
    const moves = getLegalMoveIndicesAtIndex(board, SQUARE_INDEX.d4)
    expect(moves).toContain(SQUARE_INDEX.e3)

    const move = getMove(board, SQUARE_INDEX.d4, SQUARE_INDEX.e3)
    move.apply(board)
    // White pawn on e4 must be removed and black pawn placed on e3
    expect(board.getPiece(board.getFlag(SQUARE_INDEX.e4))).toBeNull()
    expect(board.getPiece(board.getFlag(SQUARE_INDEX.e3))).toBe('P')

    move.undo()
    expect(board.save()).toBe(initialFen)
  })

  test('en passant does not wrap across a/h files and round-trips through save/clone', () => {
    const board = new ChessBoard('4k3/8/8/8/p6P/8/P7/4K3 b - h3 0 1')
    const a4Moves = getLegalMoveIndicesAtIndex(board, SQUARE_INDEX.a4)
    expect(a4Moves).not.toContain(SQUARE_INDEX.h3)

    const saved = board.save()
    expect(saved).toBe('4k3/8/8/8/p6P/8/P7/4K3 b - h3 0 1')
    const cloned = board.clone()
    expect(cloned.save()).toBe(saved)
  })

  test('prevents castling out of check or through attacked squares', () => {
    // White king in check from black rook on e8 -> cannot castle either side
    const inCheck = new ChessBoard('4r2k/8/8/8/8/8/8/R3K2R w KQ - 0 1')
    const inCheckMoves = getLegalMoveIndicesAtIndex(inCheck, SQUARE_INDEX.e1)
    expect(inCheckMoves).not.toContain(SQUARE_INDEX.g1)
    expect(inCheckMoves).not.toContain(SQUARE_INDEX.c1)

    // Black rook attacks f1 -> white cannot castle kingside, but CAN castle queenside
    const throughCheck = new ChessBoard('5r1k/8/8/8/8/8/8/R3K2R w KQ - 0 1')
    const throughCheckMoves = getLegalMoveIndicesAtIndex(throughCheck, SQUARE_INDEX.e1)
    expect(throughCheckMoves).not.toContain(SQUARE_INDEX.g1)
    expect(throughCheckMoves).toContain(SQUARE_INDEX.c1)
  })

  test('promotion move apply and undo work accurately', () => {
    const initialFen = '4k3/1P6/8/8/8/8/8/4K3 w - - 0 1'
    const board = new ChessBoard(initialFen)
    const move = getMove(board, SQUARE_INDEX.b7, SQUARE_INDEX.b8, 'Q')
    move.apply(board)
    expect(board.getPiece(board.getFlag(SQUARE_INDEX.b8))).toBe('Q')
    expect(board.getPiece(board.getFlag(SQUARE_INDEX.b7))).toBeNull()
    expect(board.isAwaitingPromotionState()).toBe(false)

    move.undo()
    expect(board.save()).toBe(initialFen)
  })

  test('toNotation outputs correct destination file and rank', () => {
    const board = new ChessBoard('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')
    expect(board.toNotation(SQUARE_INDEX.e2, SQUARE_INDEX.e4)).toBe('Pe4')
    expect(board.toNotation(SQUARE_INDEX.g1, SQUARE_INDEX.f3)).toBe('Nf3')
  })



function setUp(boardString: string) {
    const board = new ChessBoard(boardString)
    return board
}