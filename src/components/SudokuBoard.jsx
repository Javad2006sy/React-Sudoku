// components/SudokuBoard.jsx
import React from "react";
import SudokuCell from "./SudokuCell";
import { useSudoku } from "../hooks/useSudoku";

export default function SudokuBoard() {
	const {
		board,
		selected,
		selectCell,
		updateCell,
		generateNewGame,
		resetGame,
		isComplete,
	} = useSudoku("medium");

	return (
		<div className="sudoku-wrapper">
			<div className="sudoku-header">
				<h2>Sudoku Game</h2>

				<div className="sudoku-actions">
					<button onClick={() => generateNewGame("easy")}>
						Easy
					</button>
					<button onClick={() => generateNewGame("medium")}>
						Medium
					</button>
					<button onClick={() => generateNewGame("hard")}>
						Hard
					</button>
					<button onClick={resetGame}>Reset</button>
				</div>
			</div>

			<div className="sudoku-board">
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
						/>
					)),
				)}
			</div>

			{isComplete && (
				<div className="sudoku-success">🎉 Game Complete!</div>
			)}
		</div>
	);
}
