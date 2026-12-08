import { Move } from "../game/move"

const PROMO_PRIORITY: Record<string, number> = { Q: 4, R: 3, B: 2, N: 1 }

function moveOrderScore(move: Move): number {
    let score = 0
    if (move.promotingTo !== null) {
        score += 100 + (PROMO_PRIORITY[move.promotingTo] ?? 0)
    }
    if (move.isCapture) {
        score += 50
    }
    return score
}

export function prioritizeMoves(moves: Move[]) {
    return moves.sort((a, b) => moveOrderScore(b) - moveOrderScore(a))
}