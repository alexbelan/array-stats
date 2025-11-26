const { MAX_VALUE } = require("./generateMatrix");

function getSign(num) {
  if (num < 0) {
    return -1;
  } else {
    return 1;
  }
}

function analyzeMatrix(matrix) {
  let positiveStar = { row: 0, col: 0, value: matrix[0][0] };
  let rowMinPositives = new Array(matrix[0].length).fill(MAX_VALUE);
  let rowReplacements = new Array(matrix[0].length).fill(0);
  let rowStats = [];

  for (let i = 0; i < matrix.length; i++) {
    let sequenceLength = 0;
    let currentSign = null;
    for (let j = 0; j < matrix[i].length; j++) {
      // Найдем звезду
      if (matrix[i][j] < positiveStar.value) {
        positiveStar.value = matrix[i][j];
        positiveStar.row = i;
        positiveStar.col = j;
      }

      // Найдем минимальное положительное число в строке
      if (matrix[i][j] < rowMinPositives[i] && matrix[i][j] > 0) {
        rowMinPositives[i] = matrix[i][j];
      }

      // Найдем количество необходимых замен
      if (currentSign === null) {
        currentSign = getSign(matrix[i][j]);
      }
      if (currentSign === getSign(matrix[i][j])) {
        sequenceLength++;
      } else {
        currentSign = getSign(matrix[i][j]);
        rowReplacements[i] += Math.floor(sequenceLength / 3);
        sequenceLength = 1;
      }
    }
    rowReplacements[i] += Math.floor(sequenceLength / 3);
  }

  for (let i = 0; i < rowMinPositives.length; i++) {
    rowStats.push(`${rowMinPositives[i]} ${rowReplacements[i]}`);
  }

  return {
    star: `${positiveStar.row} ${positiveStar.col}`,
    rowStats,
  };
}

module.exports = {
  analyzeMatrix,
};
