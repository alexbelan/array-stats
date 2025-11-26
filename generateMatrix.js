const MATRIX_ROWS = 10;
const MATRIX_COLS = 10;
const MIN_VALUE = -100;
const MAX_VALUE = 100;

function generateMatrix(
  rows = MATRIX_ROWS,
  cols = MATRIX_COLS,
  minValue = MIN_VALUE,
  maxValue = MAX_VALUE
) {
  const matrix = [];

  for (let i = 0; i < rows; i++) {
    const row = [];

    for (let j = 0; j < cols; j++) {
      const randomNum = Math.floor(
        Math.random() * (maxValue - minValue + 1) + minValue
      );
      row.push(randomNum);
    }

    matrix.push(row);
  }

  return matrix;
}

module.exports = {
  generateMatrix,
  MIN_VALUE,
  MAX_VALUE,
};
