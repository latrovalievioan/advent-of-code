import * as fs from "fs";

const input = fs
    .readFileSync("./input_01", "utf-8")
    .trim()
    .split("\n")
    .map((s) => s.split(""));

const checkSquare = (r: number, c: number, offset: number, xs: string[][]) => {
    if (r + offset >= xs.length || c + offset >= xs.length) return 0;

    return Number(
        xs[r][c] === "#" &&
        xs[r][c + offset] === "#" &&
        xs[r + offset][c + offset] === "#" &&
        xs[r + offset][c] === "#"
    );
};

const p1 = input.reduce(
    (rAcc, row, rowI) =>
        rAcc +
        row.reduce((cAcc, _, colI) => {
            let squares = 0;

            for (let offset = 1; offset < row.length; offset++) {
                squares += checkSquare(rowI, colI, offset, input)
            }

            return cAcc + squares;
        }, 0),
    0,
);

console.log(p1);

const checkSquaresWithRotation = (
    r: number,
    c: number,
    offset: number,
    xs: string[][],
) => {
    let acc = 0;

    for (
        let i = 0;
        i < offset && r + offset < xs.length && c + offset < xs.length;
        i++
    ) {
        acc += Number(
            xs[r][c + i] === "#" &&
                xs[r + i][c + offset] === "#" &&
                xs[r + offset][c + offset - i] === "#" &&
                xs[r + offset - i][c] === "#",
        );
    }

    return acc;
};

const p2 = input.reduce(
    (rAcc, row, rowI) =>
        rAcc +
        row.reduce((cAcc, _, colI) => {
            let squares = 0;

            for (let offset = 1; offset < row.length; offset++) {
                squares += checkSquaresWithRotation(rowI, colI, offset, input);
            }

            return cAcc + squares;
        }, 0),
    0,
);

console.log(p2);
