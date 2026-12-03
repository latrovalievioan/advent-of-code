import * as fs from "fs";

const mapping = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
};

const p1 = fs
    .readFileSync("./input_01", "utf8")
    .trim()
    .split("")
    .map((s) => mapping[s])
    .reduce(
        (acc, curr, i, arr) =>
            i === 0
                ? acc + curr - 1
                : curr > arr[i - 1]
                  ? acc + curr - arr[i - 1]
                  : acc + curr + 6 - arr[i - 1],
        0,
    );

console.log(p1);

const p2 = fs
    .readFileSync("./input_01", "utf8")
    .trim()
    .split("")
    .map((s) => mapping[s])
    .sort((a, b) => {
        if (a === 1 && b === 1) return 0;

        if (a === 1) return -1;

        if (b === 1) return 1;

        return b - a;
    })
    .map((x) => (x === 1 ? 6 : x))
    .reduce(
        (acc, curr, i, arr) =>
            i === 0
                ? acc + curr - 1
                : curr > arr[i - 1]
                  ? acc + curr - arr[i - 1]
                  : acc + curr + 6 - arr[i - 1],
        0,
    );
console.log(p2);

const p2_2 = fs
    .readFileSync("./input_01", "utf8")
    .trim()
    .split("")
    .map((s) => (s === "r" ? 6 : mapping[s]))
    .sort((a, b) => a - b)
    .reduce(
        (acc, curr, i, arr) =>
            i === 0
                ? acc + curr - 1
                : curr > arr[i - 1]
                  ? acc + curr - arr[i - 1]
                  : acc + curr + 6 - arr[i - 1],
        0,
    );
console.log(p2_2);
