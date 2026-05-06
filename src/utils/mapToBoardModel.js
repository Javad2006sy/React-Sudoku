export function mapToBoardModel(rawBoard) {
	return rawBoard.map((rowArr, row) =>
		rowArr.map((cellValue, col) => ({
			value: cellValue === 0 ? null : cellValue,
			fixed: cellValue !== 0,
			row,
			col,
			block: Math.floor(row / 3) * 3 + Math.floor(col / 3),
			error: false,
		})),
	);
}
