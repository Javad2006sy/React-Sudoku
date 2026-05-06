export function generateFullBoard() {
	const board = Array.from({ length: 9 }, () => Array(9).fill(0));

	function isValid(board, row, col, num) {
		for (let x = 0; x < 9; x++) {
			if (board[row][x] === num || board[x][col] === num) return false;
		}

		const startRow = Math.floor(row / 3) * 3;
		const startCol = Math.floor(col / 3) * 3;

		for (let r = 0; r < 3; r++) {
			for (let c = 0; c < 3; c++) {
				if (board[startRow + r][startCol + c] === num) return false;
			}
		}

		return true;
	}

	function fillBoard(board) {
		for (let row = 0; row < 9; row++) {
			for (let col = 0; col < 9; col++) {
				if (board[row][col] === 0) {
					const numbers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);

					for (let num of numbers) {
						if (isValid(board, row, col, num)) {
							board[row][col] = num;
							if (fillBoard(board)) return true;
							board[row][col] = 0;
						}
					}

					return false;
				}
			}
		}

		return true;
	}

	fillBoard(board);
	return board;
}

// helper
function shuffle(arr) {
	return arr.sort(() => Math.random() - 0.5);
}

export function generatePuzzle(difficulty = "medium") {
	const board = generateFullBoard();
	let blanks = difficulty === "easy" ? 30 : difficulty === "medium" ? 40 : 50;

	while (blanks > 0) {
		const row = Math.floor(Math.random() * 9);
		const col = Math.floor(Math.random() * 9);

		if (board[row][col] !== 0) {
			board[row][col] = 0;
			blanks--;
		}
	}

	return board;
}
