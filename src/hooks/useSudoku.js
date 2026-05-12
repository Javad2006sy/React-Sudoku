// hooks/useSudoku.js
import { useState } from "react";
import { generatePuzzle } from "../utils/sudokuGenerator";
import { mapToBoardModel } from "../utils/mapToBoardModel";
import { cloneBoard, recalculateErrors } from "../utils/sudokuHelpers";

function createBoard(difficulty = "medium") {
	const rawBoard = generatePuzzle(difficulty);
	const mappedBoard = mapToBoardModel(rawBoard);
	return recalculateErrors(mappedBoard);
}

export function useSudoku(initialDifficulty = "medium") {
	const [gameState, setGameState] = useState(() => {
		const firstBoard = createBoard(initialDifficulty);
		return {
			board: firstBoard,
			initialBoard: cloneBoard(firstBoard),
		};
	});

	const [selected, setSelected] = useState({ row: null, col: null });

	function selectCell(row, col) {
		setSelected({ row, col });
	}

	function updateCell(row, col, value) {
		setGameState((prev) => {
			const newBoard = cloneBoard(prev.board);
			const targetCell = newBoard[row][col];

			if (targetCell.fixed) return prev;

			targetCell.value = value;
			return {
				...prev,
				board: recalculateErrors(newBoard),
			};
		});
	}

	function generateNewGame(difficulty = initialDifficulty) {
		const newBoard = createBoard(difficulty);

		setGameState({
			board: newBoard,
			initialBoard: cloneBoard(newBoard),
		});

		setSelected({ row: null, col: null });
	}

	function resetGame() {
		setGameState((prev) => ({
			...prev,
			board: cloneBoard(prev.initialBoard),
		}));

		setSelected({ row: null, col: null });
	}

	const { board } = gameState;

	const isComplete = board.every((row) =>
		row.every((cell) => cell.value !== null && !cell.error),
	);

	return {
		board,
		selected,
		selectCell,
		updateCell,
		generateNewGame,
		resetGame,
		isComplete,
	};
}
