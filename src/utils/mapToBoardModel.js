// utils/mapToBoardModel.js
export function mapToBoardModel(rawBoard) {
	return rawBoard.map((row, rowIndex) =>
		row.map((value, colIndex) => ({
			value: value === 0 ? null : value,
			fixed: value !== 0,
			row: rowIndex,
			col: colIndex,
			block: Math.floor(rowIndex / 3) * 3 + Math.floor(colIndex / 3),
			error: false,
		})),
	);
}
