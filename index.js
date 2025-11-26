const { generateMatrix } = require("./generateMatrix");
const { printMatrix } = require("./printMatrix");
const { analyzeMatrix } = require("./analyzeMatrix");

const matrix = generateMatrix();
const stats = analyzeMatrix(matrix);

printMatrix(matrix, stats);
