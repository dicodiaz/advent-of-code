import { input } from './inputs/day1.js';

const idToCount = {};
for (let line of input) {
  if (idToCount[line]) {
    idToCount[line]++;
  } else {
    idToCount[line] = 1;
  }
}

const dustyShed = () => {
  const sortedArray = Object.entries(idToCount).sort((a, b) => b[1] - a[1]);
  return Number(sortedArray[0][0]) * Number(sortedArray[1][0]) * Number(sortedArray[2][0]);
};

const dustyShed2 = () => {
  const sortedArray = Object.entries(idToCount).sort((a, b) => a[1] - b[1]);
  return Number(sortedArray[0][0]) * Number(sortedArray[1][0]) * Number(sortedArray[2][0]);
};

console.log(dustyShed());
console.log(dustyShed2());
