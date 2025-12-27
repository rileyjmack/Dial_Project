let X = "x";

// Each matrix represents a layer/dial of the game
let matrixOne = [
  [10, 14, 10, 14],
  [7, 14, 11, 14],
  [16, 21, 12, 11],
  [8, 21, 13, 14],
  [7, 9, 14, 11],
  [8, 9, 15, 14],
  [8, 4, 4, 11],
  [3, 4, 5, 11],
  [4, 6, 6, 14],
  [12, 6, 7, 11],
  [2, 3, 8, 14],
  [5, 3, 9, 11],
];
let matrixTwo = [
  [9, 6, 12, 9],
  [X, X, 3, X],
  [12, 2, 6, 7],
  [X, 13, X, 14],
  [6, 9, 14, 11],
  [X, X, 12, X],
  [10, 17, 3, 8],
  [X, 19, 8, X],
  [10, 3, 9, 16],
  [X, 12, X, 2],
  [1, 3, 9, 7],
  [X, 26, 20, X],
];
let matrixThree = [
  [X, 9, 12, 7],
  [X, X, X, 8],
  [X, 5, 21, 9],
  [X, X, 6, 13],
  [X, 10, 15, 9],
  [X, X, 4, 7],
  [X, 8, 9, 13],
  [X, X, 18, 21],
  [X, 22, 11, 17],
  [X, X, 26, 4],
  [X, 16, 14, 5],
  [X, X, 1, X],
];
let matrixFour = [
  [X, X, 15, 6],
  [X, X, X, X],
  [X, X, X, 11],
  [X, X, 14, 11],
  [X, X, X, 6],
  [X, X, 9, 11],
  [X, X, X, X],
  [X, X, 12, 6],
  [X, X, X, 17],
  [X, X, 4, 7],
  [X, X, X, 3],
  [X, X, 7, 11],
];
let matrixFive = [
  [X, X, X, 10],
  [X, X, X, X],
  [X, X, X, 7],
  [X, X, X, X],
  [X, X, X, 15],
  [X, X, X, X],
  [X, X, X, 8],
  [X, X, X, X],
  [X, X, X, 3],
  [X, X, X, X],
  [X, X, X, 6],
  [X, X, X, X],
];
// each accumulator tracks how many rotations have occurred for each dial, fiveAcc tracks the outermost dial
let fiveAcc = 0;
let fourAcc = 0;
let threeAcc = 0;
let twoAcc = 0;
let oneAcc = 0;
// total is the total number of combinations possible with 5 dials each with 12 positions

let total = 12 * 12 * 12 * 12 * 12;

// Iterate through all possible combinations
for (let k = 0; k < total; k++) {
  let timeCapsule = [];
  // Iterate through each row of the outermost matrix
  for (let i = 0; i < matrixFive.length; i++) {
    let row = [];
    for (let j = 0; j < matrixFive[i].length; j++) {
      // Iterate through each number of the row of the outermost matrix
      let num = matrixFive[i][j];
      num = helper(num, i, j, 5);
      // Helper function will drill down through the layers of the dials if there is no number there on the outermost dial
      row.push(num);
    }
    // Create a 'timeCapsule' or screenshot of what numbers are visible at this combination
    timeCapsule.push(row);
  }

  // Iterate through the timeCapsule and check if each row sums to 42
  let ret = [];
  for (let i = 0; i < matrixFive.length; i++) {
    let row = [];
    for (let j = 0; j < matrixFive[i].length; j++) {
      let num = timeCapsule[i][j];
      row.push(num);
    }
    // If row does not sum to 42, no need to check further rows, break out of cycle and try a new combination
    if (row.reduce((a, b) => a + b, 0) != 42) {
      break;
    } else {
      ret.push(row);
    }
  }
  // Check to see if more than 10 rows were found that sum to 42 and log all relevant information
  // modulo 12 shows the remainder for each accumulator to indicate how many turns are actually needed from the start position to reach this combination.

  if (ret.length > 10) {
    console.log(
      timeCapsule,
      ret,
      fiveAcc % 12,
      fourAcc % 12,
      threeAcc % 12,
      twoAcc % 12,
      oneAcc % 12
    );
  }
  // Pushing the first row of the top matrix to the bottom to represent a dial turn,
  // if 12 turns have occurred on a dial, the next larger dial turns once
  matrixFive.push(matrixFive.shift());
  fiveAcc++;
  if (fiveAcc % 12 === 0 && fiveAcc !== 0) {
    fourAcc++;
    matrixFour.push(matrixFour.shift());
  }
  if (fiveAcc % 12 === 0 && fourAcc % 12 === 0) {
    threeAcc++;
    matrixThree.push(matrixThree.shift());
  }
  if (fiveAcc % 12 === 0 && fourAcc % 12 === 0 && threeAcc % 12 === 0) {
    twoAcc++;
    matrixTwo.push(matrixTwo.shift());
  }
  if (
    fiveAcc % 12 === 0 &&
    fourAcc % 12 === 0 &&
    threeAcc % 12 === 0 &&
    twoAcc % 12 === 0 &&
    twoAcc !== 0
  ) {
    oneAcc++;
    matrixOne.push(matrixOne.shift());
  }
}
// Helper function works recursively and tracks which position the number is in (i,j) and which layer it is currently checking. if the number is 'x', which represents a blank space, it will check the next layer down until it finds a number. Every space on the bottom layer has a nubmer which is our base case.
function helper(num, i, j, layer) {
  if (num === "x") {
    if (layer === 5) {
      return helper(matrixFour[i][j], i, j, 4);
    }
    if (layer === 4) {
      return helper(matrixThree[i][j], i, j, 3);
    }
    if (layer === 3) {
      return helper(matrixTwo[i][j], i, j, 2);
    }
    if (layer === 2) {
      return helper(matrixOne[i][j], i, j, 1);
    }
  } else {
    return num;
  }
}
