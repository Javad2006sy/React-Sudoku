import React from "react";
import SudokuCell from "./SudokuCell";
import { useSudoku } from "../hooks/useSudoku";

const SudokuBoard = () => {
	const { board, selected, selectCell, updateCell, isComplete } = useSudoku();

	// Basic styling for the board container
	const boardStyle = {
		display: "grid",
		gridTemplateColumns: "repeat(9, 1fr)",
		gridTemplateRows: "repeat(9, 1fr)",
		width: "450px",
		height: "450px",
		border: "2px solid black",
		margin: "20px auto",
	};

	// Add inline styles for bold borders
	const getCellStyle = (row, col) => {
		const style = {};

		if (col === 8) style.borderRight = "2px solid black"; // Rightmost column
		if (col === 8) style.borderBottom = "2px solid black"; // Bottommost column
		if (col % 3 === 2 && col < 8) style.borderRight = "2px solid black"; // Bold right border for blocks
		if (row % 3 === 2 && row < 8) style.borderBottom = "2px solid black"; // Bold bottom border for blocks

		return style;
	};

	return (
		<div style={boardStyle}>
			{board.map((row, rowIndex) =>
				row.map((cell, colIndex) => (
					<SudokuCell
						key={`${rowIndex}-${colIndex}`}
						data={cell}
						isSelected={
							selected.row === rowIndex &&
							selected.col === colIndex
						}
						onSelect={selectCell}
						onChange={updateCell}
						style={getCellStyle(rowIndex, colIndex)}
					/>
				)),
			)}
			{isComplete && (
				<div
					style={{
						gridColumn: "1 / -1",
						gridRow: "1 / -1",
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						backgroundColor: "rgba(0, 255, 0, 0.2)",
					}}
				>
					Sudoku Solved
				</div>
			)}
		</div>
	);
};

export default SudokuBoard;
