// components/SudokuCell.jsx
import React from "react";

export default function SudokuCell({ data, isSelected, onSelect, onChange }) {
	const { value, fixed, row, col, error } = data;

	function handleClick() {
		onSelect(row, col);
	}

	function handleChange(e) {
		const rawValue = e.target.value;

		// فقط یک رقم از 1 تا 9 یا خالی
		if (rawValue === "") {
			onChange(row, col, null);
			return;
		}

		const parsed = Number(rawValue);

		if (!Number.isInteger(parsed) || parsed < 1 || parsed > 9) {
			return;
		}

		onChange(row, col, parsed);
	}

	const classNames = [
		"sudoku-cell",
		fixed ? "fixed" : "editable",
		error ? "error" : "",
		isSelected ? "selected" : "",
		col % 3 === 2 && col !== 8 ? "border-right-bold" : "",
		row % 3 === 2 && row !== 8 ? "border-bottom-bold" : "",
	]
		.filter(Boolean)
		.join(" ");

	return (
		<div className={classNames} onClick={handleClick}>
			{fixed ? (
				<span className="cell-value">{value}</span>
			) : (
				<input
					className="cell-input"
					type="text"
					inputMode="numeric"
					pattern="[1-9]*"
					maxLength={1}
					value={value ?? ""}
					onChange={handleChange}
				/>
			)}
		</div>
	);
}
