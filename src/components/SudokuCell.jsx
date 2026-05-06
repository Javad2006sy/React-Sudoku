import React from "react";

const SudokuCell = ({ data, onSelect, onChange, isSelected }) => {
	const { value, fixed, row, col, error } = data;

	const handleClick = () => {
		if (!fixed) {
			onSelect(row, col);
		}
	};

	const handleInputChange = (e) => {
		const inputValue = parseInt(e.target.value, 10);

		// Allow empty input (clearing the cell)
		if (isNaN(inputValue) || inputValue < 1 || inputValue > 9) {
			onChange(null);
		} else {
			onChange(inputValue);
		}
	};

	// Determine cell styling
	const cellClasses = [
		"sudoku-cell",
		fixed ? "fixed" : "editable",
		error ? "error" : "",
		isSelected ? "selected" : "",
		`border-right-${col % 3 === 2 ? "bold" : "normal"}`,
		`border-bottom-${row % 3 === 2 ? "bold" : "normal"}`,
	]
		.filter(Boolean)
		.join(" ");

	return (
		<div className={cellClasses} onClick={handleClick}>
			{fixed ? (
				<span className="value fixed-value">{value}</span>
			) : (
				<input
					type="text"
					value={value || ""}
					onChange={handleInputChange}
					className={`value ${error ? "input-error" : ""}`}
					maxLength="1"
					disabled={fixed}
				/>
			)}
		</div>
	);
};

export default SudokuCell;
