import * as fs from "fs";

const input = fs.readFileSync("./input_01", "utf-8").trim().split("\n");

// // Works with brute force
// const checkPrint = (original: string, instruction: string) => {
//     for (let i = 0; i < original.length; i++) {
//         const instructionIndex = i % instruction.length;
//
//         if (
//             original[i] !== "?" &&
//             original[i] !== instruction[instructionIndex]
//         )
//             return false;
//     }
//
//     return true;
// };
//
// // Bruteforce  ... doensn't work for p2 :(
// const fillWildCardsAndCheckPrint = (barcode: string, instruction: string) => {
//     if (instruction.length > 10) return;
//     const wcIndex = instruction.indexOf("?");
//
//     if (wcIndex === -1) {
//         if (checkPrint(barcode, instruction)) {
//             return instruction.length;
//         }
//
//         return 0;
//     }
//
//     for (let code = 97; code <= 122; code++) {
//         const letter = String.fromCharCode(code);
//
//         const next =
//             instruction.slice(0, wcIndex) +
//             letter +
//             instruction.slice(wcIndex + 1);
//
//         const x = fillWildCardsAndCheckPrint(barcode, next);
//
//         if (x > 0) {
//             return x;
//         }
//     }
// };
//
// // Reprint using bruteforce ... not working for p2
// const reprint = (barcode: string) => {
//     for (let i = 0; i < barcode.length; i++) {
//         console.log(i);
//         for (let j = i; j < barcode.length; j++) {
//             console.log(j);
//             const instruction = barcode.slice(i, j + 1);
//
//             const x = fillWildCardsAndCheckPrint(barcode, instruction);
//
//             if (x > 0) {
//                 return x;
//             }
//         }
//     }
// };
//
// const p1 = input.reduce((acc, curr) => acc + reprint(curr), 0);
//
const compare = (a:string, b:string) => {
    if(a === "?") return true

    if(b === "?") return true

    return a === b
}

const checkPrint = (original: string, instruction: string) => {
    for (let i = 0; i < original.length; i++) {
        const instructionIndex = i % instruction.length;

        if(instruction[instructionIndex] === "?") {
            instruction = instruction.slice(0, instructionIndex) + original[i] + instruction.slice(instructionIndex + 1)
        }

        if (
            !compare(original[i], instruction[instructionIndex])
        ) {

            return false;
        }
    }

    return true;
};

const getReprintCost = (barcode: string) => {
    for (let i = 0; i < barcode.length; i++) {
        for (let j = i; j < barcode.length; j++) {
            const instruction = barcode.slice(i, j + 1);

            if (checkPrint(barcode, instruction)) {
                return instruction.length;
            }
        }
    }

    return 0;
};

const p1 = input.reduce((acc, curr) => acc + getReprintCost(curr), 0)
console.log(p1)

const p2 = getReprintCost(input.join(''))
console.log(p2)

