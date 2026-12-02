import * as fs from "fs";

const mapping = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6,
};

const s = fs
    .readFileSync("./input_00", "utf8")
    .trim()
    .split("")
    .map((s) => mapping[s])
    .reduce((acc, curr, i, arr) =>
        i === arr.length - 1
            ? acc - arr[0] + 1
            : acc +
              (curr >= arr[i + 1]
                  ? acc + (6 - curr + arr[i + 1])
                  : acc + arr[i + 1] - curr),
    );

console.log(s);


// 0
// 2,5,5,6,5
// *
// 0 + 5 - 2 = 3
//
// 3
// 2,5,5,6,5
//   *
// 3 + (6 - 5 + 5) = 3 + 6 = 9
//
// 9
// 2,5,5,6,5
//     *
// 9 + 6 - 5 = 10
//
// 10
// 2,5,5,6,5
//       *
// 10 + (6 - 6 + 5) = 15
    


