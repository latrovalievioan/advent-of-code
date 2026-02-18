import * as fs from "fs";

const inputMatrix = fs
    .readFileSync("./00", "utf8")
    .trim()
    .split("\n")
    .map((s) =>
        s
            .trim()
            .split("")
            .map((c) => {
                if (c === "S") {
                    return 1;
                }

                if (c === ".") {
                    return 0;
                }

                if (c === "^") {
                    return -1;
                }
            }),
    );

let splits = 0;

for (let rI = 0; rI < inputMatrix.length - 1; rI++) {
    for (let cI = 0; cI < inputMatrix[rI].length; cI++) {
        const curr = inputMatrix[rI][cI];

        if (curr < 1) continue;

        const nextRowDown = inputMatrix[rI + 1][cI];

        if (nextRowDown >= 0) {
            inputMatrix[rI + 1][cI] += curr;
            continue;
        }

        inputMatrix[rI + 1][cI - 1] += curr
        inputMatrix[rI + 1][cI + 1] += curr;
        
        splits++
    }
}

const timelines = inputMatrix[inputMatrix.length - 1].reduce((a, c) => a + c, 0)

const drawMatrix = (matrix: number[][]) => {
    console.table(
        matrix.map((r) =>
            r.map((c) => {
                const padded = String(c).padStart(2, "");

                if (c === -1) return `\x1b[35m${padded}\x1b[0m`;
                if (c === 0) return `\x1b[90m ${padded}\x1b[0m`;

                return `\x1b[33m ${padded}\x1b[0m`;
            }),
        ),
    );
};

drawMatrix(inputMatrix);

console.log({splits, timelines})
