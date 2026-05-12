// utils/sudokuHelpers.js

export function hasConflict(board, row, col, value) {
	if (value == null) return false;

	// row check
	for (let c = 0; c < 9; c++) {
		if (c !== col && board[row][c].value === value) {
			return true;
		}
	}

	// column check
	for (let r = 0; r < 9; r++) {
		if (r !== row && board[r][col].value === value) {
			return true;
		}
	}

	// 3x3 block check
	const startRow = Math.floor(row / 3) * 3;
	const startCol = Math.floor(col / 3) * 3;

	for (let r = startRow; r < startRow + 3; r++) {
		for (let c = startCol; c < startCol + 3; c++) {
			if ((r !== row || c !== col) && board[r][c].value === value) {
				return true;
			}
		}
	}

	return false;
}

export function recalculateErrors(board) {
	return board.map((row, rowIndex) =>
		row.map((cell, colIndex) => ({
			...cell,
			error:
				cell.value != null
					? hasConflict(board, rowIndex, colIndex, cell.value)
					: false,
		})),
	);
}

export function cloneBoard(board) {
	return board.map((row) => row.map((cell) => ({ ...cell })));
}
