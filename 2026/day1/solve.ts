import * as fs from "fs";

const p1 = fs
    .readFileSync("./input_01", "utf8")
    .trim()
    .split("\n")
    .map((s) => Number(s))
    .reduce((acc, curr) => {
        if (acc[curr]) {
            acc[curr]++;
        } else {
            acc[curr] = 1;
        }

        return acc;
    }, [] as number[])
    .map((x, i) => [x, i])
    .sort((a, b) => b[0] - a[0])
    .slice(0, 3)
    .reduce((acc, curr) => acc * curr[1], 1);

console.log(p1);

const p2 = fs
    .readFileSync("./input_01", "utf8")
    .trim()
    .split("\n")
    .map((s) => Number(s))
    .reduce((acc, curr) => {
        if (acc[curr]) {
            acc[curr]++;
        } else {
            acc[curr] = 1;
        }

        return acc;
    }, [] as number[])
    .map((x, i) => [x, i])
    .sort((a, b) => a[0] - b[0])
    .slice(0, 3)
    .reduce((acc, curr) => acc * curr[1], 1);

console.log(p2);
