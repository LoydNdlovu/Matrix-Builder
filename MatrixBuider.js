function buildMatrix(rows, cols) {
  const matrix = [];

  for (let i = 0; i < rows; i++) {
    const row = new Array(cols).fill(0); // create a row filled with zeros
    matrix.push(row);
  }

  return matrix;
}