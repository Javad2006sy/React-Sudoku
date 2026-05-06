// hooks/useSudoku.js
import { useState } from "react";
import { generatePuzzle } from "../utils/sudokuGenerator";
import { mapToBoardModel } from "../utils/mapToBoardModel";

export function useSudoku() {
	const [board, setBoard] = useState(() =>
		mapToBoardModel(generatePuzzle("medium")),
	);

	const [initialBoard] = useState(board);
	const [selected, setSelected] = useState({ row: null, col: null });

	function selectCell(row, col) {
		if (board[row][col].fixed) return;
		setSelected({ row, col });
	}

	function updateCell(value) {
		if (selected.row === null) return;

		setBoard((prev) => {
			const copy = prev.map((r) => r.map((c) => ({ ...c })));
			const cell = copy[selected.row][selected.col];

			if (cell.fixed) return prev;

			// validation
			const hasError = checkConflict(
				copy,
				selected.row,
				selected.col,
				value,
			);

			cell.value = value || null;
			cell.error = hasError;

			return copy;
		});
	}

	function generateNewGame(difficulty = "medium") {
		const newRaw = generatePuzzle(difficulty);
		const newBoard = mapToBoardModel(newRaw);
		setBoard(newBoard);
		setSelected({ row: null, col: null });
	}

	function resetGame() {
		const resetBoard = initialBoard.map((row) =>
			row.map((cell) => ({ ...cell, error: false })),
		);
		setBoard(resetBoard);
		setSelected({ row: null, col: null });
	}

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

// =======================
// Validation logic
// =======================

function checkConflict(board, row, col, value) {
	if (value == null) return false;

	// Check row
	for (let c = 0; c < 9; c++) {
		if (c !== col && board[row][c].value === value) return true;
	}

	// Check column
	for (let r = 0; r < 9; r++) {
		if (r !== row && board[r][col].value === value) return true;
	}

	// Check block
	const blockTop = Math.floor(row / 3) * 3;
	const blockLeft = Math.floor(col / 3) * 3;

	for (let r = blockTop; r < blockTop + 3; r++) {
		for (let c = blockLeft; c < blockLeft + 3; c++) {
			if ((r !== row || c !== col) && board[r][c].value === value) {
				return true;
			}
		}
	}

	return false;
}
