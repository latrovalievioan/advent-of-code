import * as fs from "fs";

const inputMatrix = fs
    .readFileSync("./01", "utf8")
    .trim()
    .split("\n")
    .map((s) => s.trim().split(""));

const p1 = ((matrix: string[][]) => {
    const startColIndex = matrix[0].indexOf("S");

    matrix[1][startColIndex] = "|";

    let splits = 0;

    for (let i = 2; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            const curr = matrix[i][j];

            if (curr === "^") {
                if (matrix[i - 1][j] === "|") {
                    splits++

                    matrix[i][j - 1] = '|'
                    matrix[i][j + 1] = '|'
                }

                continue;
            }

            if(matrix[i - 1][j] === '|') {
                matrix[i][j] = '|'

                continue
            }
        }
    }

    return splits
})(inputMatrix);

console.log(p1);
