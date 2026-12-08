import Int64, { ONE, ZERO } from '../../../../logic/Int64';
import { Color, Piece, PromotablePiece } from '../../models/Piece'
import ChessBoard from '../game/board';
import { FLAGS_LOOKUP_INDEX, SQUARE_FLAGS, SQUARE_INDEX } from '../../constants/squares';
import { Move } from '../game/move';

const PROMOTABLE_PIECES: PromotablePiece[] = ['Q', 'R', 'B', 'N'];


const knightMoves = generateKnightMoves()
const kingMoves = generateKingMoves()
const WHITE_PAWN_START = Int64.fromString('0b1111111100000000')
const BLACK_PAWN_START = Int64.fromString("0b0000000011111111000000000000000000000000000000000000000000000000")
const rookEdges = [
    Int64.fromString("0b1111111100000000000000000000000000000000000000000000000000000000"),
    Int64.fromString("0b0000000100000001000000010000000100000001000000010000000100000001"),
    Int64.fromString("0b0000000000000000000000000000000000000000000000000000000011111111"),
    Int64.fromString("0b1000000010000000100000001000000010000000100000001000000010000000"),
]

const bishopEdges = [
    Int64.fromString("0b1111111110000000100000001000000010000000100000001000000010000000"),
    Int64.fromString("0b1111111100000001000000010000000100000001000000010000000100000001"),
    Int64.fromString("0b1000000010000000100000001000000010000000100000001000000011111111"),
    Int64.fromString("0b0000000100000001000000010000000100000001000000010000000111111111"),
]

const queenEdges = [
    ...rookEdges,
    ...bishopEdges
]

type Coords = [x: number, y: number]

export function generateKingMoves() {
    const lookup: Record<number, Int64> = {}
    for (let i = 0; i < 64; i++) {
        const { x, y } = toCoords(i)
        let moves = ZERO
        let candidateMoves: Coords[] = [
            [x, y + 1],
            [x + 1, y + 1],
            [x + 1, y],
            [x + 1, y - 1],
            [x, y - 1],
            [x - 1, y - 1],
            [x - 1, y],
            [x - 1, y + 1],
        ]
        candidateMoves = candidateMoves.filter(isInBounds)
        for (const move of candidateMoves) {
            const [x, y] = move
            const index = toIndex(x, y)
            moves = moves.or(ONE.shl(index))
        }
        lookup[i] = moves
    }
    return lookup
}

function isInBounds(move: Coords) {
    const [x, y] = move
    return x >= 0 && x <= 7 && y >= 0 && y <= 7
}

export function generateKnightMoves() {
    const lookup: Record<number, Int64> = {}
    for (let i = 0; i < 64; i++) {
        const { x, y } = toCoords(i)
        let moves = ZERO
        let candidateMoves: Coords[] = [
            [x - 1, y + 2],
            [x + 1, y + 2],
            [x + 2, y + 1],
            [x + 2, y - 1],
            [x + 1, y - 2],
            [x - 1, y - 2],
            [x - 2, y - 1],
            [x - 2, y + 1]
        ]
        candidateMoves = candidateMoves.filter(isInBounds)
        for (const move of candidateMoves) {
            const [x, y] = move
            const index = toIndex(x, y)
            moves = moves.or(ONE.shl(index))
        }
        lookup[i] = moves
    }
    return lookup
}

export function toIndex(x: number, y: number) {
    return y * 8 + x
}

export function toCoords(index: number) {
    const x = index % 8
    const y = Math.floor(index / 8)
    return { x, y }
}

export function getKnightAttackMask(index: number): Int64 {
    return knightMoves[index];
}

export function getKingAttackMask(index: number): Int64 {
    return kingMoves[index];
}

export function getMoveIndexesFromFlag(flag: Int64) {
    if (flag.isZero()) return []
    if (flag.isFlag()) return [flag.log2()]
    const indexes: number[] = []
    flag.forEachBit((i) => indexes.push(i))
    return indexes;
}

function checkRangeMoves(board: ChessBoard, flag: Int64, oppositeColorPieces: Int64, piecesForColor: Int64, edges: Int64[], deltas: number[]) {
    if (flag.isZero()) return ZERO
    const startIndex = flag.log2()
    let movesLow = 0
    let movesHigh = 0

    for (let direction = 0; direction < deltas.length; direction++) {
        const edge = edges[direction]
        if (board.hasPiece(edge, flag)) // we're already at the edge
            continue

        const delta = deltas[direction]
        let idx = startIndex
        for (let i = 1; i <= 7; i++) {
            idx += delta
            const pos = FLAGS_LOOKUP_INDEX[idx]
            // we're blocked by our own piece
            if (board.hasPiece(piecesForColor, pos)) {
                break
            }
            movesLow |= pos.low
            movesHigh |= pos.high
            if (board.hasPiece(edge, pos) || board.hasPiece(oppositeColorPieces, pos)) {
                break
            }
        }
    }
    return new Int64(movesLow >>> 0, movesHigh >>> 0)
}

export function checkKingMoves(board: ChessBoard, allPieces: Int64, flag: Int64, color: Color) {
    if (flag.isZero()) return ZERO

    const index = flag.log2()
    let moves = kingMoves[index]
    if (color === 'white') {
        const canKingSide = board._data._hasWhiteKingSideCastleRight
            && board.hasPiece(board._data._bitboards.white.R, SQUARE_FLAGS.h1)
            && !allPieces.isBitSet(SQUARE_INDEX.f1)
            && !allPieces.isBitSet(SQUARE_INDEX.g1)
        const canQueenSide = board._data._hasWhiteQueenSideCastleRight
            && board.hasPiece(board._data._bitboards.white.R, SQUARE_FLAGS.a1)
            && !allPieces.isBitSet(SQUARE_INDEX.b1)
            && !allPieces.isBitSet(SQUARE_INDEX.c1)
            && !allPieces.isBitSet(SQUARE_INDEX.d1)
        if ((canKingSide || canQueenSide) && !board.isSquareAttacked(flag, 'white')) {
            if (canKingSide && !board.isSquareAttacked(SQUARE_FLAGS.f1, 'white') && !board.isSquareAttacked(SQUARE_FLAGS.g1, 'white')) {
                moves = moves.or(SQUARE_FLAGS.g1)
            }
            if (canQueenSide && !board.isSquareAttacked(SQUARE_FLAGS.d1, 'white') && !board.isSquareAttacked(SQUARE_FLAGS.c1, 'white')) {
                moves = moves.or(SQUARE_FLAGS.c1)
            }
        }
    } else if (color === 'black') {
        const canKingSide = board._data._hasBlackKingSideCastleRight
            && board.hasPiece(board._data._bitboards.black.R, SQUARE_FLAGS.h8)
            && !allPieces.isBitSet(SQUARE_INDEX.f8)
            && !allPieces.isBitSet(SQUARE_INDEX.g8)
        const canQueenSide = board._data._hasBlackQueenSideCastleRight
            && board.hasPiece(board._data._bitboards.black.R, SQUARE_FLAGS.a8)
            && !allPieces.isBitSet(SQUARE_INDEX.b8)
            && !allPieces.isBitSet(SQUARE_INDEX.c8)
            && !allPieces.isBitSet(SQUARE_INDEX.d8)
        if ((canKingSide || canQueenSide) && !board.isSquareAttacked(flag, 'black')) {
            if (canKingSide && !board.isSquareAttacked(SQUARE_FLAGS.f8, 'black') && !board.isSquareAttacked(SQUARE_FLAGS.g8, 'black')) {
                moves = moves.or(SQUARE_FLAGS.g8)
            }
            if (canQueenSide && !board.isSquareAttacked(SQUARE_FLAGS.d8, 'black') && !board.isSquareAttacked(SQUARE_FLAGS.c8, 'black')) {
                moves = moves.or(SQUARE_FLAGS.c8)
            }
        }
    }
    const stepOvers = board.getPiecesForColor(color)
    const validMoves = moves.and(stepOvers.not())
    return validMoves
}


export function checkQueenMoves(board: ChessBoard, flag: Int64, oppositeColorPieces: Int64, piecesForColor: Int64) {
    return checkBishopMoves(board, flag, oppositeColorPieces, piecesForColor)
        .or(checkRookMoves(board, flag, oppositeColorPieces, piecesForColor))
}


const rookDeltas = [8, -1, -8, 1]
export function checkRookMoves(board: ChessBoard, flag: Int64, oppositeColorPieces: Int64, piecesForColor: Int64) {
    return checkRangeMoves(board, flag, oppositeColorPieces, piecesForColor, rookEdges, rookDeltas)
}

const bishopDeltas = [9, 7, -7, -9]
export function checkBishopMoves(board: ChessBoard, flag: Int64, oppositeColorPieces: Int64, piecesForColor: Int64) {
    return checkRangeMoves(board, flag, oppositeColorPieces, piecesForColor, bishopEdges, bishopDeltas)
}

export function checkKnightMoves(board: ChessBoard, flag: Int64, color: Color) {
    if (flag.isZero()) return ZERO
    const index = flag.log2()
    const moves = knightMoves[index]
    const stepOvers = board.getPiecesForColor(color)
    const validMoves = moves.and(stepOvers.not())
    return validMoves
}


export function checkPawnMoves(board: ChessBoard, flag: Int64, color: Color) {
    let validMoves = ZERO;
    const index = flag.log2();
    const x = index % 8;

    if (color === 'white') {
        validMoves = validMoves.or(getPawnForwardMoves(board, flag, WHITE_PAWN_START, true));
        validMoves = validMoves.or(getPawnCaptureMoves(board, flag, x, 'black', true));
    } else {
        validMoves = validMoves.or(getPawnForwardMoves(board, flag, BLACK_PAWN_START, false));
        validMoves = validMoves.or(getPawnCaptureMoves(board, flag, x, 'white', false));
    }

    validMoves = validMoves.or(checkEnPassant(flag, board, color))

    return validMoves;
}

function checkEnPassant(flag: Int64, board: ChessBoard, color: Color): Int64 {
    const ep = board._data._enPassantTargetSquare
    if (ep != null) {
        const epIndex = ep.log2()
        const epX = epIndex % 8
        if (color === 'white') {
            if ((epX < 7 && flag.equals(ep.shr(7))) || (epX > 0 && flag.equals(ep.shr(9)))) {
                return ep
            }
        } else {
            if ((epX > 0 && flag.equals(ep.shl(7))) || (epX < 7 && flag.equals(ep.shl(9)))) {
                return ep
            }
        }
    }
    return ZERO
}

function getPawnForwardMoves(board: ChessBoard, flag: Int64, startPosition: Int64, isWhite: boolean): Int64 {
    const forwardOne = isWhite ? flag.shl(8) : flag.shr(8);
    let moves = ZERO;

    if (!board.hasPiece(board.getAllPieces(), forwardOne)) {
        moves = moves.or(forwardOne);
        const forwardTwo = isWhite ? flag.shl(16) : flag.shr(16);
        if (board.hasPiece(startPosition, flag) && !board.hasPiece(board.getAllPieces(), forwardTwo)) {
            moves = moves.or(forwardTwo);
        }
    }
    return moves;
}

function getPawnCaptureMoves(board: ChessBoard, flag: Int64, x: number, opponentColor: Color, isWhite: boolean): Int64 {
    let captures = ZERO;
    const opponentPieces = board.getPiecesForColor(opponentColor);
    const leftCapture = isWhite ? flag.shl(7) : flag.shr(9);
    const rightCapture = isWhite ? flag.shl(9) : flag.shr(7);

    if (x > 0) captures = captures.or(leftCapture);
    if (x < 7) captures = captures.or(rightCapture);

    return captures.and(opponentPieces);
}

export function getAllLegalMoves(board: ChessBoard, color: Color): Move[] {
    const pieces = board.getPiecesForColor(color)
    const opponentPieces = board.getPiecesForColor(board.flipColor(color))
    const moves: Move[] = []
    pieces.forEachBit((i) => {
        const movesForIndex = getLegalMovesAtIndex(board, i, pieces, opponentPieces, color, true)
        for (let m = 0; m < movesForIndex.length; m++) {
            const move = movesForIndex[m]
            if (!wouldMoveResultInGivingCheckToSelf(board, move)) {
                moves.push(move)
            }
        }
    })
    return moves;
}

function wouldMoveResultInGivingCheckToSelf(board: ChessBoard, move: Move) {
    move.apply(board)
    const isCheck = board.isOpponentInCheckState() // because move.apply already changed turn
    move.undo()
    return isCheck
}

export function getMove(board: ChessBoard, from: number, to: number, promotingTo: PromotablePiece | null = null) {
    const color = board._data._turn
    const opponentColor = board.flipColor(color)
    const pieces = board.getPiecesForColor(color)
    const opponentPieces = board.getPiecesForColor(opponentColor)
    const includePromotions = promotingTo !== null
    const moves = getLegalMovesAtIndex(board, from, pieces, opponentPieces, color, includePromotions)
    for (const move of moves) {
        if (move.to === to && move.promotingTo === promotingTo) return move
    }
    throw new Error(`Should not happen - why did you expect a move from:${from} to:${to}?`)
}

export function getLegalMoveIndicesAtIndex(board: ChessBoard, from: number): number[] {
    const color = board._data._turn
    const pieces = board.getPiecesForColor(color)
    const opponentPieces = board.getPiecesForColor(board.flipColor(color))
    const legalMoves = getLegalMovesAtIndex(board, from, pieces, opponentPieces, color, false)
    return legalMoves.filter(move => !wouldMoveResultInGivingCheckToSelf(board, move)).map(move => move.to);
}

export function getLegalMovesAtIndex(
    board: ChessBoard,
    from: number,
    pieces: Int64,
    opponentPieces: Int64,
    color: Color = board._data._turn,
    includePromotions: boolean = true
): Move[] {
    const flag = board.getFlag(from)
    if (!board.hasPiece(pieces, flag)) return [];
    const piece = board.getPiece(flag)
    if (piece == null) return [];

    const moves: Move[] = []
    const moveBitboard = checkMoves(board, from, pieces, opponentPieces, color, piece)
    const epSquare = piece === 'P' ? board._data._enPassantTargetSquare : null

    moveBitboard.forEachBit((toIndex) => {
        const toFlag = board.getFlag(toIndex)
        const isCapture = board.hasPiece(opponentPieces, toFlag) || (epSquare !== null && epSquare.equals(toFlag))
        if (includePromotions && piece === 'P' && (toIndex >= 56 || toIndex <= 7)) {
            for (const promo of PROMOTABLE_PIECES) {
                moves.push(new Move(from, toIndex, isCapture, promo))
            }
        } else {
            moves.push(new Move(from, toIndex, isCapture, null))
        }
    })
    return moves;
}

export function getCheckingMoves(board: ChessBoard, king: Int64, color: Color, pieces: Int64, opponentPieces: Int64): Record<Piece, Int64> {
    if (king.isZero()) {
        return { 'P': ZERO, 'N': ZERO, 'B': ZERO, 'R': ZERO, 'Q': ZERO, 'K': ZERO }
    }
    const pawnMoves = board.checkPawnCapturesForCheck(king, color)
    const knightMovesMask = checkKnightMoves(board, king, color)
    const bishopMoves = checkBishopMoves(board, king, opponentPieces, pieces)
    const rookMoves = checkRookMoves(board, king, opponentPieces, pieces)
    const kingMovesMask = kingMoves[king.log2()].and(pieces.not())
    return {
        'P': pawnMoves,
        'N': knightMovesMask,
        'B': bishopMoves,
        'R': rookMoves,
        'Q': bishopMoves.or(rookMoves),
        'K': kingMovesMask
    }
}

function checkMoves(board: ChessBoard, fromIndex: number, sameColorPieces: Int64, oppositeColorPieces: Int64, color: Color, piece: Piece | null = null) {
    const flag = board.getFlag(fromIndex)
    const resolvedPiece = piece ?? board.getPiece(flag)
    let moves = ZERO
    switch (resolvedPiece) {
        case 'P': moves = checkPawnMoves(board, flag, color); break;
        case 'N': moves = checkKnightMoves(board, flag, color); break;
        case 'B': moves = checkBishopMoves(board, flag, oppositeColorPieces, sameColorPieces); break;
        case 'R': moves = checkRookMoves(board, flag, oppositeColorPieces, sameColorPieces); break;
        case 'Q': moves = checkQueenMoves(board, flag, oppositeColorPieces, sameColorPieces); break;
        case 'K': moves = checkKingMoves(board, sameColorPieces.or(oppositeColorPieces), flag, color); break;
    }
    return moves
}