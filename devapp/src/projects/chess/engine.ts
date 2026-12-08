import { Color } from "./models/Piece";
import { calculateOverallScoreDelta } from "./logic/scoring-heuristics/scoring";
import { getAllLegalMoves } from "./logic/move-generation/moves";
import { Move } from "./logic/game/move";
import ChessBoard from "./logic/game/board";
import { prioritizeMoves } from "./logic/scoring-heuristics/move-ordering";

const TIMEOUT_MS = 500;
const MATE_SCORE = 100000;
const MAX_SEARCH_DEPTH = 20;
const MAX_TT_ENTRIES = 100000;
const TT_FLAG = { EXACT: 0, LOWERBOUND: 1, UPPERBOUND: 2 };

interface ScoredMove {
    move: Move | null;
    score: number;
}

interface TTEntry {
    value: number;
    depth: number;
    flag: number;
}

class TranspositionTable {
    private table: Map<string, TTEntry> = new Map();

    get(hash: string): TTEntry | undefined {
        return this.table.get(hash);
    }

    set(hash: string, entry: TTEntry): void {
        if (this.table.size >= MAX_TT_ENTRIES) {
            this.table.clear();
        }
        const existing = this.table.get(hash);
        if (!existing || entry.depth >= existing.depth) {
            this.table.set(hash, entry);
        }
    }

    clear(): void {
        this.table.clear();
    }
}

export default class Engine {
    _maximizingPlayer: Color = "white";
    _timer: number = 0;
    _deadline: number = 0;
    _aborted: boolean = false;
    _nodesVisited: number = 0;
    _exploredPaths = 0;
    _prunedNodes = 0;
    _timeoutMs = 0;
    _transpositionTable = new TranspositionTable();
    _cacheHits = 0;

    findDeepeningOptimalMove(board: ChessBoard, color: Color, timeoutMs = TIMEOUT_MS): ScoredMove {
        this._timer = Date.now();
        this._deadline = this._timer + timeoutMs;
        this._aborted = false;
        this._nodesVisited = 0;
        this._exploredPaths = 0;
        this._prunedNodes = 0;
        this._cacheHits = 0;
        let depth = 1;
        let bestScore = color === "white" ? -Infinity : Infinity;
        let bestMove: Move | null = null;
        let completedDepth = 0;

        while (depth <= MAX_SEARCH_DEPTH && Date.now() < this._deadline) {
            const { move, score } = this.findBestMove(board, color, depth, -Infinity, Infinity, bestMove);
            if (this._aborted) {
                break;
            }
            bestMove = move;
            bestScore = score;
            completedDepth = depth;
            if (bestMove === null || Math.abs(bestScore) >= MATE_SCORE - 100) {
                break;
            }
            depth++;
        }

        // If depth 1 was aborted before finishing (e.g., very tight timeout), fall back to a quick depth-0/1 search without deadline
        if (bestMove === null && completedDepth === 0) {
            this._deadline = 0;
            this._aborted = false;
            const fallback = this.findBestMove(board, color, 1, -Infinity, Infinity);
            bestMove = fallback.move;
            bestScore = fallback.score;
            completedDepth = 1;
        }

        this._deadline = 0;
        this._aborted = false;
        this.printMetrics(completedDepth, bestScore);
        return { move: bestMove, score: bestScore };
    }

    findBestMove(
        board: ChessBoard,
        color: Color,
        depth: number,
        alpha: number = -Infinity,
        beta: number = Infinity,
        pvMove: Move | null = null
    ): ScoredMove {
        const moves = prioritizeMoves(getAllLegalMoves(board, color));
        if (moves.length === 0) {
            const score = board.isCheckState()
                ? (color === "white" ? -(MATE_SCORE + depth) : (MATE_SCORE + depth))
                : 0;
            return { move: null, score };
        }

        if (pvMove !== null) {
            const pvIdx = moves.findIndex(
                (m) => m.from === pvMove.from && m.to === pvMove.to && m.promotingTo === pvMove.promotingTo
            );
            if (pvIdx > 0) {
                const [found] = moves.splice(pvIdx, 1);
                moves.unshift(found);
            }
        }

        let bestMove: Move = moves[0];
        let bestScore = color === "white" ? -Infinity : Infinity;
        const nextColor = board.flipColor(color);

        for (const move of moves) {
            move.apply(board);
            const score = this.minimax(board, nextColor, depth, alpha, beta, move);
            move.undo();

            if (this._aborted) {
                return { move: bestMove, score: bestScore };
            }

            if ((color === "white" && score > bestScore) || (color === "black" && score < bestScore)) {
                bestScore = score;
                bestMove = move;
            }

            if (color === "white") {
                alpha = Math.max(alpha, bestScore);
            } else {
                beta = Math.min(beta, bestScore);
            }
            if (alpha >= beta) {
                this._prunedNodes++;
                break;
            }
        }
        return { move: bestMove, score: bestScore };
    }

    minimax(
        board: ChessBoard,
        color: Color,
        depth: number,
        alpha: number,
        beta: number,
        move: Move,
        quiescenceSearch: boolean = false
    ): number {
        if (this._deadline > 0 && (++this._nodesVisited & 1023) === 0 && Date.now() >= this._deadline) {
            this._aborted = true;
            return 0;
        }

        const origAlpha = alpha;
        const origBeta = beta;
        const hash = board.hash();
        const ttEntry = this._transpositionTable.get(hash);
        if (ttEntry && ttEntry.depth >= depth) {
            if (ttEntry.flag === TT_FLAG.EXACT) {
                this._cacheHits++;
                return ttEntry.value;
            }
            if (ttEntry.flag === TT_FLAG.LOWERBOUND) alpha = Math.max(alpha, ttEntry.value);
            else if (ttEntry.flag === TT_FLAG.UPPERBOUND) beta = Math.min(beta, ttEntry.value);
            if (alpha >= beta) {
                this._cacheHits++;
                return ttEntry.value;
            }
        }

        if (depth === 0) {
            if (!quiescenceSearch && (board.isCheckState() || move.result.capturedPiece || move.result.isEnPassantMove)) {
                return this.minimax(board, color, 2, alpha, beta, move, true);
            }
            this._exploredPaths++;
            return calculateOverallScoreDelta(board);
        }

        const moves = prioritizeMoves(getAllLegalMoves(board, color));
        if (moves.length === 0) {
            if (board.isCheckState()) {
                return color === "white" ? -(MATE_SCORE + depth) : (MATE_SCORE + depth);
            }
            return 0; // Stalemate
        }

        let bestScore = color === "white" ? -Infinity : Infinity;
        const nextColor = board.flipColor(color);

        for (const nextMove of moves) {
            nextMove.apply(board);
            const score = this.minimax(board, nextColor, depth - 1, alpha, beta, nextMove, quiescenceSearch);
            nextMove.undo();

            if (this._aborted) {
                return 0;
            }

            if (color === "white") {
                if (score > bestScore) bestScore = score;
                if (bestScore > alpha) alpha = bestScore;
            } else {
                if (score < bestScore) bestScore = score;
                if (bestScore < beta) beta = bestScore;
            }
            if (alpha >= beta) {
                this._prunedNodes++;
                break;
            }
        }

        if (!this._aborted) {
            const flag = bestScore <= origAlpha
                ? TT_FLAG.UPPERBOUND
                : bestScore >= origBeta
                    ? TT_FLAG.LOWERBOUND
                    : TT_FLAG.EXACT;
            this._transpositionTable.set(hash, { value: bestScore, depth, flag });
        }
        return bestScore;
    }

    printMetrics(depth: number, score: number) {
        const total = this._prunedNodes + this._exploredPaths;
        const prunePct = total > 0 ? ((this._prunedNodes / total) * 100.0).toFixed(2) : "0.00";
        console.log("#### metrics ####");
        console.log(`time: ${Date.now() - this._timer}`);
        console.log(`max depth: ${depth}`);
        console.log(`moves explored: ${this._exploredPaths}`);
        console.log(`transposition table hits: ${this._cacheHits}`);
        console.log(`branches pruned: ${this._prunedNodes} (${prunePct}%)`);
        console.log(`score: ${score}`);
        console.log("#################");
    }
}
