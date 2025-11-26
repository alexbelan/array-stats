const { MIN_VALUE, MAX_VALUE } = require("./generateMatrix");

// ANSI коды для цветов
const RESET = "\x1b[0m";
const WHITE = "\x1b[37m";
const ORANGE = "\x1b[38;5;208m";

function calculateMaxCellWidth(minValue, maxValue) {
  const minLength = minValue.toString().length;
  const maxLength = maxValue.toString().length;
  return Math.max(minLength, maxLength);
}

// Форматирует число с цветом
function formatNumber(num, maxWidth = 4) {
  if (num < 0) {
    return `${WHITE}${num.toString().padStart(maxWidth)}${RESET}`;
  } else if (num >= 0) {
    return `${ORANGE}${num.toString().padStart(maxWidth)}${RESET}`;
  } else {
    return `${WHITE}${num.toString().padStart(maxWidth)}${RESET}`;
  }
}

// Выводит матрицу
function printMatrix(
  matrix,
  stats,
  minValue = MIN_VALUE,
  maxValue = MAX_VALUE
) {
  const cols = matrix[0].length;

  const maxCellWidth = calculateMaxCellWidth(minValue, maxValue);

  const colsInFrame = maxCellWidth + 3;

  const frameWidth = colsInFrame * cols + 1;

  // Парсим координаты звезды из stats.star
  let starRow = -1;
  let starCol = -1;
  if (stats && stats.star) {
    const [row, col] = stats.star.split(" ").map(Number);
    starRow = row;
    starCol = col;
  }

  // Границы
  const topBorder = "╔" + "═".repeat(frameWidth - 2) + "╗";
  const rowSeparator = "╠" + "═".repeat(frameWidth - 2) + "╣";
  const bottomBorder = "╚" + "═".repeat(frameWidth - 2) + "╝";

  console.log(topBorder);

  for (let i = 0; i < matrix.length; i++) {
    const row = matrix[i];

    let rowStr = "║";

    for (let j = 0; j < cols; j++) {
      let isStar = i === starRow && j === starCol ? "*" : " ";
      rowStr += isStar + formatNumber(row[j], maxCellWidth);

      if (j < cols - 1) {
        rowStr += " ║";
      }
    }
    rowStr += " ║";

    if (stats && stats.rowStats) {
      rowStr += " " + stats.rowStats[i];
    }

    console.log(rowStr);

    if (i < matrix.length - 1) {
      console.log(rowSeparator);
    }
  }

  console.log(bottomBorder);
  console.log(
    "Справа от каждой строки выводятся: минимальное положительное число и количество необходимых замен."
  );
}

module.exports = {
  printMatrix,
};
